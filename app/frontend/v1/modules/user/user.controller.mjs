/* eslint-disable max-len */
/* eslint-disable new-cap */
'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import { User } from './user.model.mjs';
import { MerchantUser } from '../merchantUser/merchantUser.model.mjs';
import { EmailOtp } from './email.model.mjs';
import { EmailTemplate } from './emailtemplate.model.mjs';
import { UserGroup } from '../userGroup/userGroup.model.mjs';
import bcrypt from 'bcryptjs';
import * as ResponseModule from '../../common/services/response.mjs';
import jwt from 'jsonwebtoken';
import { AppConstant } from '../../common/utilities/app.constants.mjs';
import Op from 'sequelize';
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';

// import twilio from 'twilio';

/**
 * A class that can return the number 10
 */
export default class UserController extends Common {
  /**
   *
   */
  constructor() {
    super(MerchantUser);
    this.viewPath = '../app/frontend/v1/view/pages/user';
    this.index = this.index.bind(this);
    this.update = this.update.bind(this);
    this.search = this.search.bind(this);
    this.delete = this.delete.bind(this);
    this.bulkDelete = this.bulkDelete.bind(this);
    this.bulkUpdate = this.bulkUpdate.bind(this);
    this.updateMany = this.updateMany.bind(this);
    this.forgotPassword = this.forgotPassword.bind(this);
    this.verifyToken = this.verifyToken.bind(this);
    this.verify = this.verify.bind(this);
    this.resetPassword = this.resetPassword.bind(this);
    this.changePassword = this.changePassword.bind(this);
    this.getImage = this.getImage.bind(this);
    //this.userLogin = this.userLogin.bind(this);

    this.userProfile = this.userProfile.bind(this);
    this.otpSent = this.otpSent.bind(this);
    this.otpVerify = this.otpVerify.bind(this);
    this.profileUpdate = this.profileUpdate.bind(this);
    this.socialAccount = this.socialAccount.bind(this);
  }

  userProfile(req, res) {
    return new Promise((resolve, reject) => {
    });
  }
  socialAccount(req, res) {
    return new Promise((resolve, reject) => {
    });
  }

  /**
   * Customer List
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  index(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      //this.request.body.filter.userType = 1;      
      const obj = this.request.body;
      obj.nest = 1;
      obj.include = [{ model: UserGroup }];
      this.request.body = obj;
      this.request.requestType = 'return';
      super.index(this.request, this.response).then(async (results) => {
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, null, results);
      }).catch((err) => {
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, err, []);
      });
    });
  }

  /**
   * Delete
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  delete(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.requestType = 'return';
      if (this.request.params.id != '1') {
        super.delete(this.request, this.response).then(async (results) => {
          delete this.request.requestType;
          this.returnData(req, res, resolve, reject, null, results);
        }).catch((err) => {
          delete this.request.requestType;
          this.returnData(req, res, resolve, reject, err, []);
        });
      } else {
        const customError = new Error('ValidationError');
        customError.name = 'ValidationError';
        customError.errors = [{
          'field': 'id',
          'path': 'id',
          'message': MessageModule.required('CANNOTDELETESUPERADMIN', 'COMMON', '', ''),
        }];
        ResponseModule.respError(req, res, customError);
      }
    });
  }

  /**
   * Create User
   * @param {object} req
   * @param {object} res
   * @return {object} Promise
   */
  async create(req, res) {
    this.request = req;
    this.response = res;
    if (req.body && req.body.data && typeof req.body.data === 'string') {
      this.request.body = JSON.parse(req.body.data);
    }
    let error = false;
    if (this.request.method === 'POST') {
      if (!req.body.email) {
        const customError = new Error('ValidationError');
        customError.name = 'ValidationError';
        customError.errors = [{
          'field': 'field',
          'path': 'field',
          'message': 'Please specify Email.',
        }];
        error = true;
        ResponseModule.respError(req, res, customError);
      }
      if (!req.body.firstname) {
        const customError = new Error('ValidationError');
        customError.name = 'ValidationError';
        customError.errors = [{
          'field': 'field',
          'path': 'field',
          'message': 'Please specify Firstname.',
        }];
        error = true;
        ResponseModule.respError(req, res, customError);
      }
      if (!req.body.lastname) {
        const customError = new Error('ValidationError');
        customError.name = 'ValidationError';
        customError.errors = [{
          'field': 'field',
          'path': 'field',
          'message': 'Please specify Lastname.',
        }];
        error = true;
        ResponseModule.respError(req, res, customError);
      }

      const uniqueEmail = await this.Modal.findOne({ where: { email: this.request.body.email, status: [0, 1] } })
      console.log(uniqueEmail);
      if (uniqueEmail) {
        const customError = new Error('ValidationError');
        customError.name = 'ValidationError';
        customError.errors = [{
          'field': 'field',
          'path': 'field',
          'message': 'Email already exists',
        }];
        error = true;
        ResponseModule.respError(req, res, customError);
      }
      if (!this.request.body.password) {
        const customError = new Error('ValidationError');
        customError.name = 'ValidationError';
        customError.errors = [{
          'field': 'field',
          'path': 'field',
          'message': 'Please specify password.',
        }];
        error = true;
        ResponseModule.respError(req, res, customError);
      }
      return new Promise(async (resolve, reject) => {
        if (!error) {
          const file = this.request.files;
          if (!AppConstant.S3IMAGEUPLOAD) {
            if (file && Object.keys(file).length !== 0) {
              const bucket = {
                Bucket: process.env.S3BUCKET + '/' + process.env.S3BUCKETPROFILE,
              };
              const fileUploadResponse = await super.fileUploadS3(file, bucket, process.env.S3BUCKETPROFILE, true);
              if (fileUploadResponse.length > 0) {
                this.request.body['profile_photo'] = fileUploadResponse[0].filename;
              }
            }
          } else {
            if (file && Object.keys(file).length !== 0) {
              const bucket = {
                Bucket: process.env.S3BUCKET + '/' + process.env.S3BUCKETPROFILE,
              };
              const fileUploadResponse = await super.fileUploadS3(file, bucket, process.env.S3PROFILEBUCKETURL, false);
              if (this.request.body.profile_photo != null ||
                this.request.body.profile_photo != '' || this.request.body.profile_photo != undefined) {
                const params = {
                  Bucket: process.env.S3BUCKET + '/' + process.env.S3BUCKETPROFILE,
                  Key: this.request.body.profile_photo,
                };
                super.deleteS3Image(params);
              }
              if (Array.isArray(fileUploadResponse) && fileUploadResponse.length > 0) {
                this.request.body['profile_photo'] = fileUploadResponse[0].filename;
              }
            }
          }

          bcrypt.genSalt(10, (err, salt) => {
            bcrypt.hash(this.request.body.password, salt, (err, hash) => {
              this.request.body.password = hash;
              this.request.body.firstname = (this.request.body.firstname);
              this.request.body.lastname = (this.request.body.lastname);
              this.request.body.email = (this.request.body.email);
              this.request.body.phone_number = (this.request.body.phone_number);

              //const dataModal = new this.Modal(this.request.body);
              // const user = User.build(this.request.body);
              // const errors = user.validate().then((error) => {

              // });

              const dataModal = new this.Modal(this.request.body);
              dataModal.save().then(async (data) => {
                const emailContent = {
                  'username': data.firstname,
                  'name': data.firstname + ' ' + data.lastname,
                  'email': data.email,
                };
                const bccAddress = {
                  flag: false,
                  email: '',
                };
                if (this.request.body.user_register_type == 'front') {
                  this.langID = 1;
                } else {
                  this.langID = JSON.parse(this.request.headers.language).id;
                }
                /*
                const templatecotrpller = new EmailTemplateManagementController();
                const reqobj = {
                  'status': 1,
                  'TemplateType': 'Registration',
                };
                this.request.reqobj = reqobj;
                this.request.requestType = 'return';
                const emailtemplatetype = await templatecotrpller.emailTamplate(this.request, this.response);
                delete this.request.requestType;
                emailtemplatetype.translations.forEach((element) => {
                  if (element.language_id.toString() == this.langID) {
                    const templateFormate = element.body;
                    const templatestring = templateFormate;
                    const toEmailAddress = data.email;
                    resolve(super.preparedPayload(data, 1));
                  }
                });
                */
                this.returnData(req, res, resolve, reject, null, data);
              }).catch((error) => {
                const customError = new Error('ValidationError');
                customError.name = 'ValidationError';
                customError.errors = [{
                  'field': 'email',
                  'path': 'email',
                  'message': error,
                }];
                this.returnData(req, res, resolve, reject, customError, []);
              });
            });
          });
        }
      });
    }
  }
  /**
 * Update User
 * @param  {object} req
 * @param  {object} res
 * @return  {object} Promise
 */
  update(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      if (req.body && req.body.data && typeof req.body.data === 'string') {
        this.request.body = JSON.parse(req.body.data);
        delete this.request.body.password;
      }
      const file = this.request.files;
      if (!AppConstant.S3IMAGEUPLOAD) {
        if (file && Object.keys(file).length !== 0) {
          const bucket = {
            Bucket: process.env.S3BUCKET + '/' + process.env.S3BUCKETPROFILE,
          };
          const fileUploadResponse = await super.fileUploadS3(file, bucket, process.env.S3BUCKETPROFILE, true);
          if (fileUploadResponse.length > 0) {
            this.request.body['profile_photo'] = fileUploadResponse[0].filename;
          }
        }
      } else {
        if (file && Object.keys(file).length !== 0) {
          const bucket = {
            Bucket: process.env.S3BUCKET + '/' + process.env.S3BUCKETPROFILE,
          };
          const fileUploadResponse = await super.fileUploadS3(file, bucket, process.env.S3PROFILEBUCKETURL, false);
          if (this.request.body.profile_photo != null ||
            this.request.body.profile_photo != '' || this.request.body.profile_photo != undefined) {
            const params = {
              Bucket: process.env.S3BUCKET + '/' + process.env.S3BUCKETPROFILE,
              Key: this.request.body.profile_photo,
            };
            super.deleteS3Image(params);
          }
          if (Array.isArray(fileUploadResponse) && fileUploadResponse.length > 0) {
            this.request.body['profile_photo'] = fileUploadResponse[0].filename;
          }
        }
      }
      super.update(this.request, this.response).then(async (data) => {
        if (data != null && Object.keys(file).length !== 0) {
          const params = {
            bucket_name: process.env.S3BUCKET + '/' + process.env.S3BUCKETPROFILE,
            file_name: data.profile_photo,
          };
          data.profile_photo = await super.getS3SignatureUrl(params);
        } else {
          data.profile_photo = profilePicURL;
          this.returnData(req, res, resolve, reject, null, data);
        }
      }).catch((err) => {
        this.returnData(req, res, resolve, reject, err, []);
      });
    });
  }
  /**
   * User Search
   * @param  {object} req
   * @param  {object} res
   */
  search(req, res) {
  }
  /**
   * Render View File
   * @param  {string} renderPath
   * @param  {string} renderObj
   */
  render(renderPath, renderObj) {
  }
  /**
   * User Search
   * @param  {object} req
   * @param  {object} res
   */
  logout(req, res) {
    req.logout();
    req.session.destroy();
    res.redirect('/admin');
  }
  /**
   * User Search
   * @param  {object} req
   * @param  {object} res
   */
  bulkDelete(req, res) {
  }
  /**
   * User Search
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  bulkUpdate(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      // create array of id
      const criteria = {
        _id: {
          $in: this.request.ids || this.request.body.ids,
        },
      };
      // value update here
      const setValue = {};
      if (this.request.action == 'update' ||
        this.request.body.action == 'update') {
        setValue['status'] = this.request.value || this.request.body.value;
      }
      if (this.request.action == 'delete' ||
        this.request.body.action == 'delete') {
        setValue['status'] = this.request.value || this.request.body.value;
      }
      if (Object.keys(setValue).length > 0) {
        this.Modal
          .update(criteria, setValue, {
            multi: true,
          })
          .then((data, err) => {
            if (err) {
              this.returnData(req, res, resolve, reject, err, []);
            } else {
              this.returnData(req, res, resolve, reject, null, data);
            }
          });
      } else {
        this.returnData(req, res, resolve, reject, err, []);
      }
    });
  }
  /**
   * user Bulk Update
   * @param  {object} req
   * @param  {object} res
  //  * @return  {object} Promise
   */
  updateMany(req, res) {
  }

  /**
   * User forgot-password
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
*/
  forgotPassword(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      const errors = {
        email: {
          message: 'Email is Invalid',
        },
      };
      if (this.request.body.email === '') {
        ResponseModule.respError(req, res,
          errors.email.message = 'Please Enter Email');
      }
      const emailaddress = (this.request.body.email);
      const reqArr = { filter: { email: emailaddress, status: { [Op.Op.in]: [0, 1] } } };
      this.request.body = reqArr;
      this.request.requestType = 'return';
      super.index(this.request, this.request).then(async (userdata) => {
        delete this.request.requestType;
        if (userdata.length > 0) {
          const data = userdata[0];
          const reverseIdObj = {
            'token': super.reverseString(data.id.toString()),
          };
          const token = jwt.sign(reverseIdObj,
            process.env.JWTSECRETKEY,
            { expiresIn: Number(process.env.JWTEXPIRETIME) });
          let url;
          // Here we create verification link with userId. //token;
          if (this.request.body && this.request.body.type === 'admin') {
            url = AppConstant.ADMINURLSETPASSWORD + token;
          } else {
            //url = process.env.FRONTURLSETPASSWORD + token;
            url = AppConstant.ADMINURLSETPASSWORD + token;
          }
          console.log(url);

          // send email template
          const emailContent = {
            'username': data.firstname,
            'name': data.firstname + ' ' + data.lastname,
            'email': emailaddress,
            'link': url,
          };
          const bccAddress = {
            flag: false,
            email: '',
          };
          const emailBody = await EmailTemplate.findOne({ where: { code: 'FORGOTPASSWORD', language_id: 1 } })
          const templateFormate = emailBody.body;
          const templatestring = templateFormate;
          const toEmailAddress = data.email;
          super.sendMail(templatestring, emailContent, toEmailAddress, emailBody.subject, bccAddress).then((doc) => {
            if (!doc) {
              const customError = new Error('ValidationError');
              customError.name = 'ValidationError';
              customError.errors = [{
                'field': 'email',
                'path': 'email',
                'message': 'Something is wrong.',
              }];
              reject(super.preparedPayload(customError, 0));
            } else {
              ResponseModule.respSuccess(req, res, {});
            }
          });
          //ResponseModule.respSuccess(req, res, {});
          /*
          const templatecotrpller = new EmailTemplateManagementController();
          const reqobj = {
            'status': 1,
            'TemplateType': 'Forgot Password',
          };
          this.request.reqobj = reqobj;
          this.request.requestType = 'return';
          const emailtemplatetype = await templatecotrpller.emailTamplate(this.request, this.response);
          delete this.request.requestType;
          emailtemplatetype.translations.forEach((element) => {
            if (element.language_id.toString() == mongoose.Types.ObjectId('5d43de669e156d1334c064ff')) {
              const templateFormate = element.body;
              const templatestring = templateFormate;
              const toEmailAddress = data.email;
              super.sendMail(templatestring, emailContent, toEmailAddress, 'FORGOT PASSWORD LINK', bccAddress).then((doc) => {
                if (!doc) {
                  const customError = new Error('ValidationError');
                  customError.name = 'ValidationError';
                  customError.errors = [{
                    'field': 'email',
                    'path': 'email',
                    'message': 'Something is wrong.',
                  }];
                  reject(super.preparedPayload(customError, 0));
                } else {
                  ResponseModule.respSuccess(req, res,
                      {data: {
                        message: 'successfully sent email to registered email ',
                      }});
                }
              });
            }
          });
          */
        } else {
          const customError = new Error('ValidationError');
          customError.name = 'ValidationError';
          customError.errors = [{
            'field': 'email',
            'path': 'email',
            'message': MessageModule.required('RECORDNOTFOUND', 'COMMON', '', ''),
          }];
          ResponseModule.respError(req, res, customError);
        }
      }).catch((error) => {
        const customError = new Error('ValidationError');
        customError.name = 'ValidationError';
        customError.errors = [{
          'field': 'email',
          'path': 'email',
          'message': MessageModule.required('RECORDNOTFOUND', 'COMMON', '', '')
        }];
        this.returnData(req, res, resolve, reject, customError, {});
      });
    });
  }
  /**
   * User resetPassword
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  resetPassword(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      if (this.request.body.password &&
        this.request.body.confirmpassword && this.request.body.token) {
        if (this.request.body.password != this.request.body.confirmpassword) {
          const customError = new Error('ValidationError');
          customError.name = 'ValidationError';
          customError.errors = [{
            'field': 'password',
            'path': 'password',
            'message': 'Confirm Password is not same.',
          }];
          ResponseModule.respError(req, res, customError);
        } else {
          bcrypt.genSalt(10, (err, salt) => {
            bcrypt.hash(this.request.body.password, salt, (err, hash) => {
              this.request.body.password = hash;
              jwt.verify(req.body.token,
                process.env.JWTSECRETKEY, (err, tokenData) => {
                  if (err) {
                    reject(super.preparedPayload(err, 0));
                  } else {
                    this.request.body['id'] = super.reverseString(tokenData.token);
                    super.update(this.request, this.response).then((data) => {
                      if (!req.params.version) {
                        resolve(super.preparedPayload(data, 1));
                      } else {
                        resolve(super.preparedPayload(data, 1));
                      }
                    }).catch((err) => {
                      const errObj = JSON.parse(JSON.stringify(err));
                      reject(super.preparedPayload(errObj, 0));
                    });
                  }
                });
            });
          });
        }
      } else {
        const customError = new Error('ValidationError');
        customError.name = 'ValidationError';
        customError.errors = [{
          'field': 'password',
          'path': 'password',
          'message': MessageModule.required('PASSWORDNOTMATCH', 'COMMON', '', '')
        }];
        ResponseModule.respError(req, res, customError);
      }
    });
  }

  /**
   * User Token verify
   * @param  {object} req
   * @param  {object} res
   * // @return  {object} Promise
   */
  verifyToken(req, res) {
  }
  /**
   * User verify
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  verify(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      if (req.params.version || req.body.token) {
        jwt.verify(req.body.token,
          process.env.JWTSECRETKEY, (err, tokenData) => {
            if (err) {
              const customError = new Error('ValidationError');
              customError.name = 'ValidationError';
              customError.errors = [];
              customError.errors.push({
                'field': 'token',
                'path': 'token',
                'message': 'Invalid Token',
              });
              ResponseModule.respError(req, res,
                customError);
            } else {
              this.request.reqArr = {
                id:
                  super.reverseString(tokenData.token)
              };
              this.request.body = { emailconfirmed: true, status: 1 };
              super.findOneAndModify().then((dataResp) => {
                // redirect to frontend
                const data = { status: 1 };
                if (!req.params.version) {
                  resolve(super.preparedPayload(data, 1));
                } else {
                  resolve(super.preparedPayload(data, 1));
                }
              }).catch((err) => {
                const errObj = JSON.parse(JSON.stringify(err));
                reject(super.preparedPayload(errObj, 0));
              });
            }
          });
      } else {
        const error = {
          message: MessageModule.required('INVALIDTOKEN', 'COMMON', '', '')
        };
        ResponseModule.respError(req, res, error);
      }
    });
  }

  /**
   * User newPassword
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  changePassword(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      if (this.request.body.oldpassword && this.request.body.password &&
        this.request.payload.id) {
        this.request.params['id'] = this.request.payload.id;
        /*if (this.request && this.request.params) {
          this.request.params['id'] = this.request.payload.id;
        } else {
          this.request['params'] = {
            id: this.request.payload.id,
          };
        }*/

        this.request['requestType'] = 'return';
        super.view(this.request, this.response).then((user) => {
          delete this.request.requestType;
          bcrypt.compare(
            this.request.body.oldpassword,
            user.password
          ).then((isMatch, err) => {
            if (err) throw err;
            if (isMatch) {
              bcrypt.genSalt(10, (err, salt) => {
                bcrypt.hash(this.request.body.password, salt, (err, hash) => {
                  this.request.body.password = hash;
                  this.request.body['id'] = this.request.payload.id;
                  this.request['requestType'] = 'return';
                  super.update(this.request, this.response).then((data) => {
                    delete this.request.requestType;
                    if (!req.params.version) {
                      resolve(super.preparedPayload(data, 1));
                    } else {
                      resolve(super.preparedPayload(data, 1));
                    }
                  }).catch((err) => {
                    const errObj = JSON.parse(JSON.stringify(err));
                    reject(super.preparedPayload(errObj, 0));
                  });
                });
              });
            } else {
              const customError = new Error('ValidationError');
              customError.name = 'ValidationError';
              customError.errors = [{
                'field': 'password',
                'path': 'password',
                'message': MessageModule.required('OLDPASSWORDNOTCORRECT', 'COMMON', '', ''),
              }];
              ResponseModule.respError(req, res, customError);
            }
          });
        });
      } else {
        const customError = new Error('ValidationError');
        customError.name = 'ValidationError';
        customError.errors = [];
        if (!req.body.oldpassword) {
          customError.errors.push({
            'field': 'oldpassword',
            'path': 'oldpassword',
            'message': MessageModule.required('OLDPASSWORDREQUIRED', 'COMMON', '', ''),
          });
        }
        if (!req.body.password) {
          customError.errors.push({
            'field': 'password',
            'path': 'password',
            'message': MessageModule.required('NEWPASSWORDREQUIRED', 'COMMON', '', ''),
          });
        }
        /*if (!req.body.id) {
          customError.errors.push({
            'field': 'id',
            'path': 'id',
            'message': 'You are not Authorized',
          });
        }*/
        ResponseModule.respError(req, res, customError);
      }
    });
  }
  /**
   * surveyor Login
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  otpSent(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      const customError = new Error('ValidationError');
      customError.name = 'ValidationError';
      if (typeof this.request.body.email === 'undefined' || this.request.body.email === '') {
        customError.errors = [{
          'field': 'email',
          'path': 'COMMON',
          'message': MessageModule.required('INCORRECTEMAIL', 'COMMON', '', ''),
        }];
        ResponseModule.respError(req, res, customError);
      }
      if (this.request.body.email) {
        await EmailOtp.destroy({ where: { email: this.request.body.email } });
        const otpCode = Math.floor(100000 + Math.random() * 9000);
        //const otpCode = '123456';
        this.request.body.verification_code = otpCode;
        this.request.body.status = 1;
        await EmailOtp.create(this.request.body).then(async (userData) => {
          const emailBody = await EmailTemplate.findOne({ where: { code: 'EMAILVERIFICATION', language_id: 1 } })
          const templateFormate = emailBody.body;
          const templatestring = templateFormate;
          const toEmailAddress = userData.email;
          const bccAddress = {
            flag: false,
            email: '',
          };
          const emailContent = {
            'otpCode': otpCode,
            'username': this.request.body.email
          };
          super.sendMail(templatestring, emailContent, toEmailAddress, emailBody.subject, bccAddress).then((doc) => {
            if (!doc) {
              const customError = new Error('ValidationError');
              customError.name = 'ValidationError';
              customError.errors = [{
                'field': 'email',
                'path': 'email',
                'message': 'Something is wrong.',
              }];
              reject(super.preparedPayload(customError, 0));
            } else {
              ResponseModule.respSuccess(req, res, {});
            }
          });
          // resolve(super.preparedPayload({}, 1));
        });
      }
    });
  }
  /**
     * User Otp verify
     * @param  {object} req
     * @param  {object} res
     * @return  {object} Promise
     */
  otpVerify(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request['requestType'] = 'return';
      const customError = new Error('ValidationError');
      if (typeof this.request.body.email === 'undefined' || this.request.body.email === '') {
        customError.name = 'ValidationError';
        customError.errors = [{
          'field': 'email',
          'path': 'email',
          'message': MessageModule.required('INCORRECTEMAIL', 'COMMON', '', ''),
        }];
        ResponseModule.respError(req, res, customError);
      }
      if (typeof this.request.body.verification_code === 'undefined' || this.request.body.verification_code === '') {
        customError.name = 'ValidationError';
        customError.errors = [{
          'field': 'verification_code',
          'path': 'verification_code',
          'message': MessageModule.required('VERIFACTIONCODEREQUIRED', 'COMMON', '', ''),
        }];
        ResponseModule.respError(req, res, customError);
      }
      const emailData = await EmailOtp.findOne({
        where: {
          email: this.request.body.email,
          verification_code: this.request.body.verification_code,
        }
      });
      if (emailData) {
        await EmailOtp.destroy({ where: { email: this.request.body.email } });
        ResponseModule.respSuccess(req, res, {});
      } else {
        customError.name = 'ValidationError';
        customError.errors = [{
          'field': 'error',
          'path': 'error',
          'message': MessageModule.required('INVALIDOTP', 'COMMON', '', ''),
        }];
        ResponseModule.respError(req, res, customError);
      }
    });
  }

  profileUpdate(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;

      if (req.body && req.body.data && typeof req.body.data === 'string') {
        this.request.body = JSON.parse(req.body.data);
      }

      const file = this.request.files;
      if (!AppConstant.S3IMAGEUPLOAD) {
        if (file && Object.keys(file).length !== 0) {
          const bucket = {
            Bucket: process.env.S3BUCKET + '/' + process.env.S3BUCKETPROFILE,
          };
          const fileUploadResponse = await super.fileUploadS3(file, bucket, process.env.S3BUCKETPROFILE, true);
          if (fileUploadResponse.length > 0) {
            this.request.body['pic'] = fileUploadResponse[0].filename;
          }
        }
      } else {
        if (file && Object.keys(file).length !== 0) {
          const bucket = {
            Bucket: process.env.S3BUCKET + '/' + process.env.S3BUCKETPROFILE,
          };
          const fileUploadResponse = await super.fileUploadS3(file, bucket, process.env.S3PROFILEBUCKETURL, false);
          if (this.request.body.pic != null ||
            this.request.body.pic != '' || this.request.body.pic != undefined) {
            const params = {
              Bucket: process.env.S3BUCKET + '/' + process.env.S3BUCKETPROFILE,
              Key: this.request.body.pic,
            };
            super.deleteS3Image(params);
          }
          if (Array.isArray(fileUploadResponse) && fileUploadResponse.length > 0) {
            this.request.body['pic'] = fileUploadResponse[0].filename;
          }
        }
      }

      this.request.body.id = req.payload.id;
      this.request.body.status = 1;
      super.update(this.request, this.response).then(async (data) => {
        if (data != null && Object.keys(file).length !== 0) {
          const params = {
            bucket_name: process.env.S3BUCKET + '/' + process.env.S3BUCKETPROFILE,
            file_name: data.pic,
          };
          data.pic = await super.getS3SignatureUrl(params);
        } else {
          data.pic = profilePicURL;
          this.returnData(req, res, resolve, reject, null, data);
        }
      }).catch((err) => {
        this.returnData(req, res, resolve, reject, err, []);
      });
    });
  }

  /**
  * User View
  * @param  {object} req
  * @param  {object} res
  * @return {object} Promise
  */
  view(req, res) {
    return new Promise((resolve) => {
      this.request = req;
      this.response = res;
      const reqArr =
      {
        where: {
          'id': req.params.id
        }
      };
      this.request.reqArr = reqArr;
      this.request.requestType = 'return';
      super.findWhere().then(async (data) => {
        delete this.request.requestType;
        if (data.length > 0) {
          resolve(super.preparedPayload(data[0], 1));
          /*if (AppConstant.S3IMAGEUPLOAD && (data[0].pic != null
             || data[0].pic != '' || data[0].pic != undefined)) {
            const params = {
              bucket_name: process.env.S3BUCKET + '/' + process.env.S3BUCKETPROFILE,
              file_name: data[0].pic,
            };
            data.pic = await super.getS3SignatureUrl(params);
            resolve(super.preparedPayload(data[0], 1));
          } else {
            resolve(super.preparedPayload(data[0], 1));
          }*/
        } else {
          resolve(super.preparedPayload({}, 1));
        }
      });
    });
  }

  async getImage(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      //console.log(req.query.imagename);
      let imagename;
      if (req.query.chatuserid) {
        let userInfo = await User.findOne({ where: { chat_user_id: req.query.chatuserid } })
        imagename = userInfo.profile_pic ? userInfo.profile_pic : 'image_not_available.png';
      } else {
        imagename = req.query.imagename && req.query.imagename != 'null' && req.query.imagename != 'undefined' ? req.query.imagename : 'image_not_available.png';
      }

      if (AppConstant.S3IMAGEUPLOAD) {
        super.resizeImage(process.env.S3BUCKET + '/' + process.env.S3BUCKETPROFILE, imagename, '', req.query.width ? req.query.width : 950, req.query.height ? req.query.height : 950).then(async (val) => {
          res.writeHead(200, { 'Content-Type': 'image/jpeg' });
          res.write(val, 'binary');
          res.end(undefined, 'binary');
        });
      } else {
        super.resizeImageLocal(process.env.S3BUCKET + '/' + process.env.S3BUCKETPROFILE, imagename, process.env.S3BUCKETPROFILE + '/', req.query.width ? req.query.width : 950, req.query.height ? req.query.height : 950).then(async (val) => {
          res.writeHead(200, { 'Content-Type': 'image/jpeg' });
          res.write(val, 'binary');
          res.end(undefined, 'binary');
        });
      }
    });
  }
}
