/* eslint-disable max-len */
import { AppConstant } from '../../common/utilities/app.constants.mjs';
// import UserGroupController from '../../modules/userGroup/userGroup.controller.mjs';
import ModuleController from '../../modules/module/module.controller.mjs';
import * as ResponseModule from '../../common/services/response.mjs';
import jwttoken from 'jsonwebtoken';
import { MerchantUser } from '../../modules/merchantUser/merchantUser.model.mjs'

import { UserUdid } from '../../modules/user/userudid.model.mjs'
import { UserGroup } from '../../modules/userGroup/userGroup.model.mjs';
import { Language } from '../../modules/language/language.model.mjs';
import Op from 'sequelize';
import { createClient } from 'redis';
import { MerchantUserRelation } from '../../modules/merchantUser/merchantUserRelation.model.mjs';
import { Merchant } from '../../modules/merchant/merchant.model.mjs';

// const UserGroup = new UserGroupController();
const Module = new ModuleController();

export const getTokenFromHeaders = (req) => {
  const {
    headers: { authorization },
  } = req;
  if (authorization && authorization.split(' ')[0] === 'Bearer') {
    return authorization.split(' ')[1];
  } else {
    if (req.session.token) {
      return req.session.token;
    }
  }
  return null;
};

export const checktoken = (req, res, next) => {
  const {
    headers: { authorization },
  } = req;
  if (authorization && authorization.split(' ')[0] === 'Bearer') {
    jwttoken
      .verify(authorization.split(' ')[1],
      process.env.JWTSECRETKEY, { ignoreExpiration: true }, async (err, token) => {
          if (err) {
            ResponseModule.respError(req, res, err);
          } else {
            MerchantUser.hasMany(MerchantUserRelation);
            const userInfo = await MerchantUser.findOne({ where: { id: token.id, deleted_at : {
              [Op.Op.eq]: null
            },  status: 1}, include: [UserGroup, Language, MerchantUserRelation], nest: true, raw: true });

            if (userInfo?.usergroup) {
              userInfo.usergroup.permission = JSON.parse(userInfo?.usergroup.permission);
            }
            await MerchantUser.update({ last_used_app: new Date(), language: req.headers.language }, { where: { id: userInfo?.id } });
            if (req.headers.udid != '' && req.headers.udid != undefined) {
              await UserUdid.update({ language: req.headers.language }, { where: { udid: req.headers.udid } });
            }
            req.payload = userInfo;
            req.merchantId = req.headers.merchantid;
            if (req.method == 'POST') {
              if (req.body) { req.body.created_by = userInfo?.id };
            }
            if (req.method == 'PATCH') {
              if (req.body) { req.body.updated_by = userInfo?.id };
            }
            if (req.method == 'DELETE') {
              if (req.body) { req.body.deleted_by = userInfo?.id };
            }
            if (req.body) {
              req.body.merchant_id = req.merchantId
            };


            const merchantInfo = await Merchant.findOne({ where: { id:req.merchantId , status: 1 }});
             
            if(userInfo != null){
              const { redirection } = req.body;

              if((!redirection && merchantInfo == null && req.merchantId) || (userInfo.merchant_user_relations && userInfo.merchant_user_relations.merchantId && userInfo.merchant_user_relations.status != 1)) {
                const customError = new Error('UserNotExistError');
                customError.name = 'UserNotExistError';
                ResponseModule.respError(req, res, customError);
              } else {
                return next();
              }
            }else{
              const customError = new Error('UserNotExistError');
              customError.name = 'UserNotExistError';
              ResponseModule.respError(req, res, customError);
            }
          }
        });
  } else if (req.session.token) {
    jwttoken
      .verify(req.session.token,
        process.env.JWTSECRETKEY, { ignoreExpiration: true }, async (err, token) => {
          if (err) {
            ResponseModule.respError(req, res, err);
          } else {
            const userInfo = await MerchantUser.findOne({ where: { id: token.id }, raw: true });
            //check plan expired or not
            // if(userInfo.is_premium == 1) {
            //   const today = new Date().toISOString().replace(/T/, ' ').replace(/\..+/, '');
            //   const planExpiry = new Date(userInfo.package_end_date).toISOString().replace(/T/, ' ').replace(/\..+/, '');
            //   if(today > planExpiry) {
            //     userInfo.is_premium = 0;
            //     await User.update({is_premium: 0},{where: {id: userInfo.id}});
            //   }                  
            // }

            req.payload = userInfo;
            req.merchantId = req.headers.merchantid;
            if (req.method == 'POST') {
              if (req.body) { req.body.created_by = userInfo.id };
            }
            if (req.method == 'PATCH') {
              if (req.body) { req.body.updated_by = userInfo.id };
            }
            if (req.method == 'DELETE') {
              if (req.body) { req.body.deleted_by = userInfo.id };
            }
            if (req.body) {
              req.body.merchant_id = req.merchantId
            };
            return next();
          }
        });
  } else {
    const customError = new Error('UnauthorizedError');
    customError.name = 'UnauthorizedError';
    ResponseModule.respError(req, res, customError);
  }
};

export const checkacl = (req, res, next) => {  

  if (req.route.path.charAt(0) === '/') {
    req.route.path = req.route.path.substr(1);
  }
  if (req.payload) {

    const usertypecode = req.payload.usertypecode;
    if (usertypecode == 1) {
      return next();
    } else {
      const reqArrModule =
      {
        $or:
          [
            { "rights.routes.api": req.route.path },
            { "rights.routes.admin": req.route.path },
            { "rights.routes.frontend": req.route.path }
          ]
      };

      let reqCuston = req;
      reqCuston.reqArr = reqArrModule;
      reqCuston.requestType = 'return';
      var usergroup = req.payload.usergroup;
      Module.findAll(reqCuston, res).then((moduleData) => {
        if (moduleData && moduleData.length) {
          var slug = [];
          var permissions = [];
          var allPermission = [];
          var havePermission = false;
          moduleData.forEach(element => {
            var rights = element.rights;
            rights.forEach(r => {
              if (r.routes.api == req.route.path || r.routes.admin == req.route.path || r.routes.frontend == req.route.path) {
                permissions.push(r.function);
              }
            })
            allPermission[element.slug] = permissions;
            //Object.assign(allPermission, {[element.slug]: permissions});            
          });
          Object.keys(allPermission).forEach(function (key, index) {
            if (usergroup && usergroup.length) {
              usergroup.forEach(u => {
                var uPermission = u.permission;
                if (uPermission[key] && uPermission[key].length > 0) {
                  allPermission[key].forEach(ap => {
                    var n = uPermission[key].includes(ap);
                    if (n) {
                      havePermission = true;
                    }
                  });
                }
              });
            }
          });
          if (havePermission) {
            //req.reqArr = [];
            delete req.reqArr;
            delete req.requestType;
            return next();
          } else {
            const customError = new Error('UnauthorizedError');
            customError.name = 'UnauthorizedError';
            ResponseModule.respError(req, res, customError);
          }
          //return next();
        } else {
          delete req.reqArr;
          delete req.requestType;
          const customError = new Error('UnauthorizedError');
          customError.name = 'UnauthorizedError';
          ResponseModule.respError(req, res, customError);

        }
        //return next();
      }).catch((error) => {

        delete req.reqArr;
        delete req.requestType;
        const customError = new Error('UnauthorizedError');
        customError.name = 'UnauthorizedError';
        ResponseModule.respError(req, res, customError);
      });

    }
  } else {
    delete req.reqArr;
    delete req.requestType;
    const customError = new Error('UnauthorizedError');
    customError.name = 'UnauthorizedError';
    ResponseModule.respError(req, res, customError);
  }
};

export const checksession = async (req, res, next, route) => { 
  const {
    headers: {deviceloginid, email, merchantid}
  } = req;

// console.log('<<<<<<<<<< REDIS_URL', process.env.REDIS_URL , '>>>>>>>>>>>>>>>>>' );
// console.log('<<<<<<<<<< ENV_REDIS_URL', process.env.ENV_REDIS_URL , '>>>>>>>>>>>>>>>>>' );
// console.log(process.env.DB_HOST,'<<<<<<<<<<<<<<DB_HOST>>>>>>>>>>>>>')
// console.log(process.env.DB_USER,'<<<<<<<<<<<<<<DB_USER>>>>>>>>>>>>>')
// console.log(process.env.DB_PORT,'<<<<<<<<<<<<<<DB_PORT>>>>>>>>>>>>>')
// console.log(process.env.DB_NAME,'<<<<<<<<<<<<<<DB_NAME>>>>>>>>>>>>>')
// console.log(process.env.DB_PASS,'<<<<<<<<<<<<<<DB_PASS>>>>>>>>>>>>>')
// console.log('<<<<<<<<<< route', route , '>>>>>>>>>>>>>>>>>' );

  if (route === 'merchant/onboarding' || route === 'merchant/merchantprofile' || route === 'completeregistration') {
    return next();
  }

  const client = createClient({
    url: process.env.ENV_REDIS_URL
  });

  await client.connect();
  let routeHasPermission = true;
  const value = await client.get( `${req?.headers['x-user-id']}${email}${merchantid}`);
  // console.log(JSON.parse(value)?.user?.permissions,'<<<<<<<<<<<<<<<permission>>>>>>>>>>>>>>>>>>>>')
  if(JSON.parse(value)) {
    console.log("get session value <<<<<<<<<<<<<<<<<", value, JSON.parse(value).device_login_id, value['device_login_id'] == deviceloginid);
    let merchantPermissions = [];
    merchantPermissions = JSON.parse(value)?.user?.permissions; 
    if(!merchantPermissions && JSON.parse(value)?.user?.permission) {
      merchantPermissions = JSON.parse(value)?.user?.permission;
    }
    if(merchantPermissions) {
      if(
      (req.path.indexOf('/merchantcustomer') >= 0 && req.path.indexOf('/merchantcustomer/list') <= -1 && req.method == "POST" && !merchantPermissions.includes('contact_create')) || 
      (req.path.indexOf('/merchantcustomer') >= 0 && req.path.indexOf('/merchantcustomer/list') <= -1 && (req.method == "PUT" || req.method == "PATCH") && !merchantPermissions.includes('contact_edit')) ||
      (req.path.indexOf('/merchantcustomer') >= 0 && req.path.indexOf('/merchantcustomer/list') <= -1 && (req.method == "DELETE") && !merchantPermissions.includes('contact_delete')) ||

      (req.path.indexOf('/merchantrole/list') >= 0 && !merchantPermissions.includes('system_user_role_access')) || 
      (req.path.indexOf('/merchantrole') >= 0 && req.path.indexOf('/merchantrole/list') <= -1 && req.method == "POST" && !merchantPermissions.includes('system_user_role_access')) || 
      (req.path.indexOf('/merchantrole') >= 0 && req.path.indexOf('/merchantrole/list') <= -1 && (req.method == "PUT" || req.method == "PATCH") && !merchantPermissions.includes('system_user_role_access')) ||
      (req.path.indexOf('/merchantrole') >= 0 && req.path.indexOf('/merchantrole/list') <= -1 && (req.method == "DELETE") && !merchantPermissions.includes('system_user_role_access')) ||

      (req.path.indexOf('/team/list') >= 0 && !merchantPermissions.includes('system_user_team_access')) || 
      (req.path.indexOf('/team') >= 0 && req.path.indexOf('/team/list') <= -1 && req.method == "POST" && !merchantPermissions.includes('system_user_team_access')) || 
      (req.path.indexOf('/team') >= 0 && req.path.indexOf('/team/list') <= -1 && (req.method == "PUT" || req.method == "PATCH") && !merchantPermissions.includes('system_user_team_access')) ||
      (req.path.indexOf('/team') >= 0 && req.path.indexOf('/team/list') <= -1 && (req.method == "DELETE") && !merchantPermissions.includes('system_user_team_access')) ||

      (req.path.indexOf('/merchantinfo') >= 0 && !merchantPermissions.includes('business_profile')) || 

      (req.path.indexOf('/task/list') >= 0 && !merchantPermissions.includes('task_view')) || 
      (req.path.indexOf('/task') >= 0 && req.path.indexOf('/task/list') <= -1 && req.method == "POST" && !merchantPermissions.includes('task_create')) || 
      (req.path.indexOf('/task') >= 0 && req.path.indexOf('/task/list') <= -1 && (req.method == "PUT" || req.method == "PATCH") && !merchantPermissions.includes('task_edit')) ||
      (req.path.indexOf('/task') >= 0 && req.path.indexOf('/task/list') <= -1 && (req.method == "DELETE") && !merchantPermissions.includes('task_delete')) ||

      (req.path.indexOf('/goal/list') >= 0 && !merchantPermissions.includes('goal_view')) || 
      (req.path.indexOf('/goal') >= 0 && req.path.indexOf('/goal/list') <= -1 && req.method == "POST" && !merchantPermissions.includes('goal_create')) || 
      (req.path.indexOf('/goal') >= 0 && req.path.indexOf('/goal/list') <= -1 && (req.method == "PUT" || req.method == "PATCH") && !merchantPermissions.includes('goal_edit')) ||
      (req.path.indexOf('/goal') >= 0 && req.path.indexOf('/goal/list') <= -1 && (req.method == "DELETE") && !merchantPermissions.includes('goal_delete')) ||

      // (req.path.indexOf('/merchantuser/list') >= 0 && !merchantPermissions.includes('system_user_view_all')) ||
      (req.path.indexOf('/merchantuser/invited') >= 0 && !merchantPermissions.includes('system_user_view_all')) || 
      (req.path.indexOf('/merchantuser') >= 0 && req.path.indexOf('/merchantuser/list') <= -1 && req.method == "POST" && !merchantPermissions.includes('system_user_create')) || 
      (req.path.indexOf('/merchantuser') >= 0 && req.path.indexOf('/merchantuser/list') <= -1 && (req.method == "PUT" || req.method == "PATCH") && !merchantPermissions.includes('system_user_edit')) ||
      (req.path.indexOf('/merchantuser') >= 0 && req.path.indexOf('/merchantuser/list') <= -1 && (req.method == "DELETE") && !merchantPermissions.includes('system_user_delete')) || 
      (req.path.indexOf('/reports') >= 0 && req.path.indexOf('/reports/top-customer') <= -1 && (req.method == "POST") && !merchantPermissions.includes('top_customers_reports_access')) ||
      (req.path.indexOf('/reports') >= 0 && req.path.indexOf('/reports/ratio-sales-quotes') <= -1 && (req.method == "POST") && !merchantPermissions.includes('ratio_sales_quotes_access'))||
      (req.path.indexOf('/reports') >= 0 && req.path.indexOf('/reports/deal-goal-list') <= -1 && (req.method == "POST") && !merchantPermissions.includes('deal_goal_list_access'))||
      (req.path.indexOf('/reports') >= 0 && req.path.indexOf('/reports/ratio-quote-stages') <= -1 && (req.method == "POST") && !merchantPermissions.includes('ratio_stage_quotes_access'))||
      (req.path.indexOf('/reports') >= 0 && req.path.indexOf('/reports/sales-order-per-region') <= -1 && (req.method == "POST") && !merchantPermissions.includes('sales_order_per_region_access'))||
      (req.path.indexOf('/reports') >= 0 && req.path.indexOf('/reports/invoice') <= -1 && (req.method == "POST") && !merchantPermissions.includes('invoice_reports_access'))||
      (req.path.indexOf('/reports') >= 0 && req.path.indexOf('/reports/account-statement') <= -1 && (req.method == "POST") && !merchantPermissions.includes('account_statement_access'))||
      (req.path.indexOf('/reports') >= 0 && req.path.indexOf('/reports/ratio-team-quotes-overview') <= -1 && (req.method == "POST") && !merchantPermissions.includes('ratio_team_quotes_overview_access'))||
      (req.path.indexOf('/reports') >= 0 && req.path.indexOf('/reports/payments-list') <= -1 && (req.method == "POST") && !merchantPermissions.includes('payments_list'))
      // (req.path.indexOf('/reports') >= 0 && req.path.indexOf('/reports/invoice') <= -1 && (req.method == "POST") && !merchantPermissions.includes('invoice_reports_access'))

      ) {
        routeHasPermission = false;
      } 
    } 
  }

  if(req.path.indexOf('/merchantuserdata/list') >= 0) {
    routeHasPermission = true;
  }
  let merchantData = JSON.parse(value)?.user?.merchants;  
  let unauthorizedError = false;
  // for(let i = 0; i < merchantData?.length; i++) {
  //   if(merchantData[i].id == merchantid) {
  //     const merchantPlanEndDate = new Date(merchantData[i].plan_end_date);
  //     const todaysDate = new Date();
  //     const merchantStripeRenewalDays = Math.ceil((todaysDate.getTime() - merchantPlanEndDate.getTime()) / (1000 * 60 * 60 * 24))  
  //     if(merchantStripeRenewalDays > 0) {
  //       unauthorizedError = true;
  //       routeHasPermission = false;
  //     }
  //   }
  // }

  if(!routeHasPermission && !unauthorizedError)  {
    ResponseModule.respSuccess(req, res, {});
  } else {
    // console.log(req.path);
    // console.log(routeHasPermission);
    if (value && JSON.parse(value)?.device_login_id == deviceloginid && routeHasPermission) {
      await client.disconnect();
      return next();
    }
    if(req.path.indexOf('/updatemerchantplan') >= 0) {
      await client.disconnect();
      return next();
    }
    await client.disconnect();
    const customError = new Error('UnauthorizedError');
    customError.name = 'UnauthorizedError';
    ResponseModule.respError(req, res, customError);
  }
}

export const auth = {
  required: checktoken,
  acl: checkacl,
  checksession
};
