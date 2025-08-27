'use strict';
import fs from 'fs';
import ModuleController from
  '../modules/module/module.controller.mjs';
import AuthController from '../modules/AuthModule/auth/auth.controller.mjs';
import ErrorController from '../modules/error/error.controller.mjs';
import UserController from '../modules/user/user.controller.mjs';
import IconsController  from '../modules/icons/icons.controller.mjs'; 
import {camelize} from './../../../utilities/common.mjs';
import {auth} from '../common/services/auth.mjs';
import {sequelizeCon} from '../common/services/sequelize.mjs';
import TaskController from '../modules/task/task.controller.mjs'; 
import MerchantCustomerController from '../modules/merchantCustomer/merchantCustomer.controller.mjs'; 
import MerchantController from '../modules/merchant/merchant.controller.mjs'; 
import CustomerPackageController from '../modules/customer-package/customerPackages.controller.mjs';
import QuotesTemplateController from '../modules/quote listing/quotesTemplatesListings.controller.mjs';
import GoalController from '../modules/goal/goal.controller.mjs';
import LanguageController from '../modules/language/language.controller.mjs';
/**
 * A class that can return the number 10
 */
export default class Router {
  /**
   * @param  {object} app
   */
  constructor(app) {
    this.request = app.request;
    this.response = app.response;
    this.app = app;
  }

  /**
   * Define Routing Rule
   * @param  {string} routeType
   * @param  {string} version
   */
  defineRoute(routeType = null, version = null) {
    (async () => {
      await sequelizeCon.sync().then(result => {
        // new dbSeed();
        // Define Login Route
        const Auth = new AuthController();
        const Error = new ErrorController();    
        const usercntr = new UserController();  
        const iconController = new IconsController(); 
        const taskController = new TaskController();  
        const MerchantCustomer = new MerchantCustomerController(); 
        const CustomerPackages = new CustomerPackageController();
        const merchantController = new MerchantController();
        const quotesTemplateController = new QuotesTemplateController();
        const goalController = new GoalController()
        const languageController = new LanguageController()

        this.app.route('/healthcheck').get(Auth.healthcheck);      
        this.app.route('/:type/:version/user/getImage').get(usercntr.getImage);
        this.app.route('/user/getImage').get(usercntr.getImage);
        this.app.route('/icon/getIcon').get(iconController.index);
        this.app.route('/task/taskStatus').post(taskController.addTaskStatus); 
        this.app.route('/task/taskStatus/list').post(taskController.getTaskStatus);
        this.app.route('/task/taskStatus').put(taskController.deleteTaskStatus); 
        this.app.route('/task/taskStatus/edit').put(taskController.editTaskStatus); 
        this.app.route('/task/taskStatus/orders/edit').put(taskController.editTaskStatusOrder); 
        this.app.route('/task/archivedTask').put(taskController.deleteTaskStatus); 
        this.app.route('/merchantcustomer/downloadCsv').post(MerchantCustomer.downloadCsv); 
        this.app.route('/downloadfile').get(MerchantCustomer.downloadAwsFile);
        this.app.route('/customerpackage/edit').post(CustomerPackages.update); 
        this.app.route('/customerpackage/delete/:id').delete(CustomerPackages.delete);
        this.app.route('/merchant/couponVerify').post(merchantController.couponVerify);
        this.app.route('/merchant/languages').get(languageController.index);
        this.app.route('/reports/top-customer').post(quotesTemplateController.index);
        this.app.route('/reports/ratio-sales-quotes').post(quotesTemplateController.ratioQuotesSales);
        this.app.route('/reports/deal-goal-list').post(goalController.dealGoal); 
        this.app.route('/reports/ratio-quote-stages').post(quotesTemplateController.ratioQuotesStage);
        this.app.route('/reports/sales-order-per-region').post(quotesTemplateController.salesOrderPerRegion);
        this.app.route('/reports/invoice').post(quotesTemplateController.quoteInvoices);
        this.app.route('/reports/account-statement').post(quotesTemplateController.quoteAccountStatement);
        this.app.route('/reports/ratio-quotes-overview').post(quotesTemplateController.ratioQouteOverview);
        this.app.route('/reports/ratio-team-quotes-overview').post(quotesTemplateController.ratioTeamQouteOverview);
        this.app.route('/reports/invoice-overview').post(quotesTemplateController.invoicesOverview);
        this.app.route('/reports/payments-list').post(quotesTemplateController.PaymentListing);


        if (routeType === 'api') {
          this.app.route('/:type/:version/auth/login').post(Auth.login);
        } else {
          this.app.route('/auth/login').post(Auth.login);
          this.app.route('/').get((req, res, next) => {
            res.render('../app/frontend/'+version+
            '/view/pages/auth/login/login.pug');
          });
          this.app.route('/404').get(Error.notFound);
          this.app.route('/401').get(Error.unAuthorize);
        }
        // Define Dynamic Module
        const module = new ModuleController();
        const reqArr = 
          {
            where: {
              status: 1,
            },
          };
        const reqObj = {
          'reqArr': reqArr,
          'requestType': 'return',
        };
        
        module.index(reqObj, {}).then((data) => {
          // console.log(data,'ssssssssssssssssss')
          if (data) {            
            //for (const val in data) {
            data.forEach((val) => {
              const moduleActions = JSON.parse(val.rights);              
              //const moduleActions = val.rights;          
              const moduleName = camelize(val.name);
              if (moduleActions.length >0) {
                const controllerfile = './../modules/'
                + moduleName + '/'
                + moduleName + '.controller.mjs';                
                const controllerFullPath = dirname+
                '/app/frontend/'+version+'/modules/'
                + moduleName + '/'
                + moduleName + '.controller.mjs';     
                // console.log(controllerFullPath, '>>>>>> controllerFullPath')           
                fs.access(controllerFullPath, (err) => {
                  if (!err) {
                    (async () => {
                      const {default: ControllerClass} = await import(
                          controllerfile
                      );
                      const controllerObj = new ControllerClass();                      
                      moduleActions.forEach((actions) => {   
                        // console.log(actions.routes,'rrrrrrrrrrrrrr')                    
                        // console.log(actions.function,'rrrrrrrrrrrrrr function ')                    
                        // console.log(controllerObj[actions.function],'rrrrrrrrrrrrrr controllerObj')                    
                        if (actions.routes[routeType]) {
                          let currentRoute = actions.routes[routeType];
                          if (currentRoute.charAt(0) !== '/') {
                            currentRoute = '/'+currentRoute;
                          }                                
                          actions.method.forEach((methods) => {
                            try {                             
                              switch (methods) {
                                case 'POST':
                                  if ( actions.aclCheck &&
                                      actions.authCheck) {
                                    this.app.route(currentRoute).post(
                                        auth.required,
                                        auth.acl,
                                        auth.checksession,
                                        controllerObj[actions.function],
                                    );
                                  } else if (actions.authCheck) {
                                    this.app.route(currentRoute).post(
                                        auth.required,
                                        (req, res, next) => auth.checksession(req,  res, next, actions.routes[routeType]),
                                        controllerObj[actions.function],
                                    );
                                  } else if (actions.aclCheck) {
                                    this.app.route(currentRoute).post(
                                        auth.acl,
                                        controllerObj[actions.function],
                                    );
                                  } else {
                                    this.app.route(currentRoute).post(
                                        controllerObj[actions.function],
                                    );
                                  }
                                  break;
                                case 'PATCH':
                                  if (
                                    actions.aclCheck
                                  && actions.authCheck
                                  ) {
                                    this.app.route(currentRoute).patch(
                                        auth.required,
                                        auth.acl,
                                        auth.checksession,
                                        controllerObj[actions.function],
                                    );
                                  } else if (actions.authCheck) {
                                    this.app.route(currentRoute).patch(
                                        auth.required,
                                        auth.checksession,
                                        controllerObj[actions.function],
                                    );
                                  } else if (actions.aclCheck) {
                                    this.app.route(currentRoute).patch(
                                        auth.acl,
                                        controllerObj[actions.function],
                                    );
                                  } else {
                                    this.app.route(currentRoute).patch(
                                        controllerObj[actions.function],
                                    );
                                  }
                                  break;
                                case 'PUT':
                                  if (
                                    actions.aclCheck
                                  && actions.authCheck) {
                                    this.app.route(currentRoute).put(
                                        auth.required,
                                        auth.acl,
                                        auth.checksession,
                                        controllerObj[actions.function],
                                    );
                                  } else if (actions.authCheck) {
                                    this.app.route(currentRoute).put(
                                        auth.required,
                                        auth.checksession,
                                        controllerObj[actions.function],
                                    );
                                  } else if (actions.aclCheck) {
                                    this.app.route(currentRoute).put(
                                        auth.acl,
                                        controllerObj[actions.function],
                                    );
                                  } else {
                                    this.app.route(currentRoute).put(
                                        controllerObj[actions.function],
                                    );
                                  }
                                  break;
                                case 'GET':
                                  if (
                                    actions.aclCheck
                                  && actions.authCheck) {
                                    this.app.route(currentRoute).get(
                                        auth.required,
                                        auth.acl,
                                        auth.checksession,
                                        controllerObj[actions.function],
                                    );
                                  } else if (actions.authCheck) {
                                    this.app.route(currentRoute).get(
                                        auth.required,
                                        auth.checksession,
                                        controllerObj[actions.function],
                                    );
                                  } else if (actions.aclCheck) {
                                    this.app.route(currentRoute).get(
                                        auth.acl,
                                        controllerObj[actions.function],
                                    );
                                  } else {
                                    this.app.route(currentRoute).get(
                                        controllerObj[actions.function],
                                    );
                                  }
                                  break;
                                case 'DELETE':
                                  if (
                                    actions.aclCheck
                                  && actions.authCheck) {
                                    this.app.route(currentRoute).delete(
                                        auth.required,
                                        auth.acl,
                                        auth.checksession,
                                        controllerObj[actions.function],
                                    );
                                  } else if (actions.authCheck) {
                                    this.app.route(currentRoute).delete(
                                        auth.required,
                                        auth.checksession,
                                        controllerObj[actions.function],
                                    );
                                  } else if (actions.aclCheck) {
                                    this.app.route(currentRoute).delete(
                                        auth.acl,
                                        controllerObj[actions.function],
                                    );
                                  } else {
                                    this.app.route(currentRoute).delete(
                                        controllerObj[actions.function],
                                    );
                                  }
                                  break;
                              }                              
                            } catch (e) {
                              console.log('Current route :' + currentRoute + ' \n Error ::', e);
                            }
                          });
                        }
                      });
                    })();
                  } else {
                    console.log('err is'+JSON.stringify(err));
                  }
                });
              }
            });
          }
        }).catch((err) => {
          //console.log(err);
        });
      }).catch(err => {
          console.log(err);
      });
      // Code here
    })();    
  }
}
