import * as ResponseModule from '../../../common/services/response.mjs';
import passport from 'passport';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { AppConstant } from '../../../../../utilities/app.constants.mjs';
import '../../../../../../config/passport.mjs'; // root config
import UserController from '../../user/user.controller.mjs';
import { MessageModule } from '../../../common/utilities/commonErrMessage.mjs';
// import {Language} from '../../language/language.model.mjs';
// import {UserUdid} from '../../user/userudid.model.mjs';
import { Merchant } from '../../merchant/merchant.model.mjs';
import { sequelizeCon } from '../../../common/services/sequelize.mjs';
import Op from 'sequelize';

/**
 * A class that can return the number 10
 */
export default class AuthController extends UserController {
  /**
   *
   */
  constructor() {
    super();
    this.request;
    this.response;
    this.login = this.login.bind(this);
    this.healthcheck = this.healthcheck.bind(this);
  }
  /**
   * Healthcheck
   * @param  {object} req
   * @param  {object} res
   */
  async healthcheck(req, res) {
    this.request = req;
    this.response = res;
    try {
      await sequelizeCon.authenticate();
      // console.log('Connection has been established successfully.');
      //ResponseModule.respSuccess(req, res, {"data": {"connected": 1},"status": 1, "status_code": 200, "message": "connected to the database"});
      res.status(200).json({ "data": {}, "status": 0, "status_code": 200, "message": "Successful" });
    } catch (error) {
      console.error('Unable to connect to the database:', error);
      const customError = new Error('ValidationError');
      customError.name = 'ValidationError';
      customError.errors = [{
        'field': 'email',
        'path': 'email',
        'message': 'Unable to connect to the database',
      }];
      //ResponseModule.respError(req, res, customError); 
      res.status(500).json({ "data": {}, "status": 1, "status_code": 500, "message": "Unable to connect to the database" });
    }
  }
  /**
   * Login
   * @param  {object} req
   * @param  {object} res
   */
  login(req, res) {
    this.request = req;
    this.response = res;

    this.checkUserDelete(this.request, this.response).then((userData) => {

      if(userData == null){
        const customError = new Error('ValidationError');
          customError.name = 'ValidationError';
          customError.errors = [{
            'field': 'email',
            'path': 'email',
            'message': MessageModule.required('ACCOUNTDELETED', 'COMMON', '', ''),
          }];
          return ResponseModule.respError(req, res, customError);
      }

      passport.authenticate('local', { session: false }, (err, user, info) => {
        
        if (err) {
          const error = { message: MessageModule.required('EMAILPASSINCORRECT', 'COMMON', '', '') };
          ResponseModule.respError(req, res, error);
        }
        if (!user) {
          const customError = new Error('ValidationError');
          customError.name = 'ValidationError';
          customError.errors = [{
            'field': 'email',
            'path': 'email',
            'message': MessageModule.required('EMAILPASSINCORRECT', 'COMMON', '', ''),
          }];
          ResponseModule.respError(req, res, customError);
        } else if(user.status == 2) {
          const customError = new Error('ValidationError');
          customError.name = 'ValidationError';
          customError.errors = [{
            'field': '',
            'path': '',
            'message': MessageModule.required('ACCOUNTDEACTIVATED', 'COMMON', '', ''),
          }];
          ResponseModule.respError(req, res, customError);
        }else {
          // Check Password
          // console.log(this.request.body);
          // console.log(user);
          bcrypt.compare(
            this.request.body.password,
            user.password
          ).then((isMatch, err) => {
            if (err) throw err;
            if (isMatch) {
              this.request.login(user, { session: false }, (loginerr) => {
                if (loginerr) {
                  ResponseModule.respError(req, res, loginerr);
                }
                const reqArr =
                {
                  where: {
                    'email': user.email,
                  },
                };
                this.request.reqObj = reqArr;
                this.request.requestType = 'return';
                // this.request.reqObj.include = [
                //   { model: Merchant, attributes: ['id', 'business_name', 'profile_photo', 'onboarding'], through: { attributes: ['role_id', 'superadmin'] } },
                // ];
                // console.log(this.request.body);
                this.findOne(this.request, this.response).then(async (userdata) => {
                  const userDataObj = userdata.toJSON();
  
                  // if(this.request.body.udid) {                  
                  //   await UserUdid.destroy({where: {udid: this.request.body.udid}}); 
                  //   await UserUdid.create({token: this.request.body.token, udid: this.request.body.udid, os: this.request.body.os, userId: userdata.id, language: this.request.headers.language});                  
                  // }
                  // if(userDataObj.userType != '2') {
                  //   userDataObj['usergroup'] = (await userdata.getUsergroup()).toJSON();
                  //   await Language.findAll({where: {status: 1}, attributes: ['id', 'name', 'locale']}).then(async (languageData) => {                       
                  //     userDataObj['language'] = languageData;                                         
                  //   });
                  // }
  
                  let token;
                  if (userDataObj.userType != '2') {
                    token = jwt.sign(userDataObj, process.env.JWTSECRETKEY, { expiresIn: Number(process.env.JWTEXPIRETIME) });
                  } else {
                    token = jwt.sign({ id: userDataObj.id }, process.env.JWTSECRETKEY, { expiresIn: Number(process.env.JWTEXPIRETIME) });
                  }
  
                  delete this.request.requestType;
                  this.request.session.token = token;
                  const data = {
                    'accessToken': 'Bearer ' + token,
                  };
                  const age = this.calculateAge(userDataObj.birthdate);
                  userDataObj.age = age;
                  data.user = userDataObj; // userdata[0];  
  
                  ResponseModule.respSuccess(req, res, data);
                  /*
                    const userDataObj = userdata[0];                    
                    const token = jwt.sign(userDataObj,
                      AppConstant.JWTSECRETKEY,
                      {expiresIn: AppConstant.JWTEXPIRETIME});
                      //var token1 = jwt.sign({ foo: 'bar' }, 'shhhhh');                    
                  this.request.session.token = token;
                  const data = {
                    'accessToken': 'Bearer ' + token,
                  };
                  data.user = userDataObj; // userdata[0];
                  // data.user.usergroup = userDataObj.usergroup[0];
                  ResponseModule.respSuccess(this.request,
                      this.response, data);*/
                }).catch((error) => {
                  ResponseModule.respError(req, res, error);
                });
              });
            } else {
              const error = new Error('ValidationError');
              error.name = 'ValidationError';
              error.errors = [{
                'field': 'password',
                'path': 'password',
                'message': MessageModule.required('EMAILPASSINCORRECT', 'COMMON', '', ''),
              }];
              ResponseModule.respError(req, res, error);
            }
          });
        }
      })(this.request, this.response);
    });
  }

  async checkUserDelete(){
    const reqArr ={
            where: {
              deleted_at: {
                [Op.Op.eq]: null
              },
              [Op.Op.or]: {
                email: this.request.body.email,
                username: this.request.body.email,
              }
            },
          };
    
    this.request.reqObj = reqArr;
    this.request.requestType = 'return';

    return await this.findOne(this.request, this.response);
  }
}
