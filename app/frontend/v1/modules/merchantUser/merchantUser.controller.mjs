'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import { Merchant } from '../merchant/merchant.model.mjs';
import { AppConstant } from '../../common/utilities/app.constants.mjs';
import { MerchantRole } from '../merchantRole/merchantRole.model.mjs';
import { MerchantUser } from './merchantUser.model.mjs';
import { MerchantUserRelation } from './merchantUserRelation.model.mjs';
import { MerchantUserDetails } from './merchantUserDetails.model.mjs';
import { MerchantUserMainAddress } from './merchantUserMainAddress.model.mjs';
import { MerchantTeam } from '../team/team.model.mjs';
import { MerchantTeamUsers } from './merchantTeamUsers.model.mjs';
import { MerchantUserContact } from './merchantUserContactNumber.model.mjs';
import { PhoneCode } from '../phoneCode/phonecode.model.mjs';
import { MerchantPermissions } from '../merchantPermission/merchantPermission.model.mjs';
import * as ResponseModule from '../../common/services/response.mjs';
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { MerchantInviteUsers } from '../merchant/merchantInviteUsers.model.mjs';
import Stripe from 'stripe';
import bcrypt from 'bcryptjs';
import { MerchantUserPermissions } from './merchantUserPermissions.model.mjs';
import { MerchantDetails } from '../merchant/merchantDetails.model.mjs';
import QueryTypes from 'sequelize';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import Op from 'sequelize';
import Bull from "bull";
import moment from 'moment';
import NeverBounce from 'neverbounce';

/**
 * A class that can return the number 10
 */
export default class MerchantUserController extends Common {
  constructor() {
    super(MerchantUser);
    this.index = this.index.bind(this);
    this.view = this.view.bind(this);
    this.create = this.create.bind(this);
    this.update = this.update.bind(this);
    this.delete = this.delete.bind(this);
    this.invitedDelete = this.invitedDelete.bind(this);
    this.getmerchant = this.getmerchant.bind(this);
    this.userDeactive = this.userDeactive.bind(this);
    this.resetPassword = this.resetPassword.bind(this);
    this.updatePassword = this.updatePassword.bind(this);
    this.uploadProfileImage = this.uploadProfileImage.bind(this);
    this.updateMerLanguage = this.updateMerLanguage.bind(this);
    this.invitedUserList = this.invitedUserList.bind(this);
    this.merchantUserList = this.merchantUserList.bind(this);
    this.updateInvitedUserEmail = this.updateInvitedUserEmail.bind(this);
    this.checkUserExist = this.checkUserExist.bind(this);
    this.reactivateUser = this.reactivateUser.bind(this);
    this.viewPath = '../app/frontend/v1/view/pages/merchantuser';
  }
  /**
   * MerchantUser completeregistration
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  index(req, res) {
    return new Promise(async (resolve, reject) => {
      this.Modal = MerchantUser
      this.request = req;
      this.response = res;

      let loginUserId = this.request.payload.id;
      let merchantId = this.request.merchantId;
      MerchantUser.belongsTo(MerchantUserRelation);
      if (this.request.body && this.request.body.list == 1) {

        this.request.body.where = {};
        this.request.body.include = [
          { model: MerchantUserDetails },
          { model: MerchantUserRelation, where: { merchant_id: merchantId } }
        ];
      } else {
        this.request.body.include = [
          { model: MerchantUserRelation, where: { merchant_id: merchantId } },
          { model: MerchantUserDetails, required: false, where: { merchant_id: merchantId } },
          { model: MerchantTeam, through: { attributes: [] } },
          { model: MerchantRole, required: false, as: 'merUserRole', through: { required: true, as: 'merchant_user_relations', where: { merchant_id: merchantId } } }
        ];

        this.request.body.where = {
          "status": this.request.body.where != undefined ? this.request.body.where.status : '',
          "id": { [Op.Op.ne]: loginUserId }
        };
      }


      this.request.body.created_at = 
      this.request.body.nest = true;
      this.request.body.rawNest = true;
      this.request.requestType = 'return';

      if (this.request.body.includeLoginUser) {
        this.request.body.limit = this.request.body.limit - 1;
      }

      let finalResults;
      super.index(this.request, this.response).then(async (results) => {
        delete this.request.requestType;
        if (this.request.body.page == 1 && this.request.body.where.status != 2) {
          let loginUserData = [];
          try {
            let query;

            if (this.request.body.search != "") {
              query = {
                "id": loginUserId,
                [Op.Op.or]: [{
                  "fname": {
                    [Op.Op.like]: '%' + this.request.body.search + '%'
                  },
                }, {
                  "lname": {
                    [Op.Op.like]: '%' + this.request.body.search + '%'
                  },
                }, {
                  "email": {
                    [Op.Op.like]: '%' + this.request.body.search + '%'
                  }
                }]
              };
            } else {
              query = { "id": loginUserId };
            }

            loginUserData = await MerchantUser.findAll({
              where: query, include: [
                { model: MerchantUserDetails },
                { model: MerchantUserRelation, where: { merchant_id: merchantId } },
                { model: MerchantTeam, through: { attributes: [] } },
                { model: MerchantRole, required: false, as: 'merUserRole', through: { required: false, as: 'merchant_user_relations', where: { merchant_id: merchantId } } }
              ]
            });

          } catch (err) {
            console.log(err);
          }

          //concate login user and filter user data
          finalResults = JSON.parse(JSON.stringify(loginUserData.concat(results)));
          for(let i = 0; i < finalResults.length; i++) {
            let relation = finalResults[i]['merchant_user_relations'] ? finalResults[i]['merchant_user_relations'][0] : null;
            if (relation && relation['created_at']) {
              finalResults[i]['created_at'] = relation['created_at'];
            }
            if(finalResults[i]['merchant_user_relations'] && finalResults[i]['merchant_user_relations'][0]['superadmin'] == "1") {
              if(finalResults[i]['merUserRole'].length > 0) {
                // console.log(finalResults[i]);
                finalResults[i]['merUserRole'][0]['name'] = "Superadmin";
                finalResults[i].superadmin = 1;
              } else {
                finalResults[i]['merUserRole'].push({'name': "Superadmin"});
                finalResults[i].superadmin = 1;
              }
            }
          }
        } else {
          finalResults = results;
        }

        this.returnData(req, res, resolve, reject, null, finalResults);
      }).catch((err) => {
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, err, []);
      });
    });
  }

  /**
    * Merchant User Insert
    * @param  {object} req
    * @param  {object} res
    * @return  {object} Promise
    */
  create(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;

      if (req.fields && req.fields && typeof req.fields === "string") {
        this.request.body = JSON.parse(req.fields);
      }

      // File Upload Code Start
      const file = this.request.files;
      this.request.requestType = 'return';
      MerchantUser.hasMany(MerchantUserRelation);
      MerchantUser.hasMany(MerchantTeamUsers);
      this.request.body.include = ['merchant_user_details', 'merchant_user_contact_numbers', 'merchant_user_relations', 'merchant_team_users', 'merchant_users_permissions'];

      if (!AppConstant.S3IMAGEUPLOAD) {
        if (file && Object.keys(file).length !== 0) {
          const bucket = {
          };
          const fileUploadResponse = await super.fileUploadS3(
            file,
            bucket,
            process.env.S3BUCKETPROFILE,
            true
          );
          if (fileUploadResponse.length > 0) {
            this.request.body["profile_pic"] = fileUploadResponse[0].filename;
          }
        }
      } else {
        if (file && Object.keys(file).length !== 0) {
          const bucket = {
            Bucket: process.env.S3BUCKET + '/' + process.env.S3BUCKETPROFILE,
          };

          const fileUploadResponse = await super.fileUploadS3(file, bucket, process.env.S3PROFILEBUCKETURL, false);

          if (this.request.body.profile_pic != null ||
            this.request.body.profile_pic != '' || this.request.body.profile_pic != undefined) {
            const params = {
              Bucket: process.env.S3BUCKET + '/' + process.env.S3BUCKETPROFILE,
              Key: this.request.body.profile_pic,
            };
            super.deleteS3Image(params);
          }
          if (Array.isArray(fileUploadResponse) && fileUploadResponse.length > 0) {
            this.request.body['profile_pic'] = fileUploadResponse[0].filename;
          }
        }
      }

      super.create(this.request, this.response).
        then(async (data) => {
          delete this.request.requestType;
          // const stringToEncrypt = value.email + '#' +this.request.merchantId + "#" + new Date().getTime();
          // const encrypt = this.encrypt(stringToEncrypt);
          // await MerchantInviteUsers.create({
          //   merchantId: this.request.merchantId ? this.request.merchantId : value.merchantId,
          //   email: value.email,
          //   roleId: value.roleId,
          //   verificationToken: encrypt,
          //   fname: value.fname,
          //   lname: value.lname
          // });      
          // const emailData = {};
          // emailData.template = "A - Workspace invitation";
          // emailData.to = value.email;
          // emailData.templateProperties = {};
          // emailData.templateProperties.person = {};
          // emailData.templateProperties.person.company = this.request.body.business_name;
          // emailData.templateProperties.person.firstName = value.fname + ' ' + value.lname;
          // emailData.templateProperties.person.email = value.email;
          // emailData.templateProperties.loginURL = AppConstant.FRONTURL + "auth/create-password?u=" + encrypt;
          // this.sendEmail(emailData);
          this.returnData(req, res, resolve, reject, null, data);
        }).catch((err) => {
          this.returnData(req, res, resolve, reject, err, []);
        });
    });
  }

  /**
   * View Merchant  User Details
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  view(req, res) {
    return new Promise(async (resolve, reject) => {
      this.Modal = MerchantUser
      this.request = req;
      this.response = res;
      this.request.body.where = {
        id: this.request.params ? this.request.params.id : '',
      }      
      MerchantUser.belongsTo(MerchantUserRelation);
      if (req.payload.id == this.request.params.id) {
        this.request.body.include = [
          // { model: Merchant, through: { attributes: [] } },
          { model: MerchantUserRelation, where: { merchant_id: req.headers.merchantid }},
          { model: MerchantUserDetails, required: false },
          { model: MerchantUserMainAddress, required: false, where: { status: 1 } },
          { model: MerchantUserContact, required: false, include: [PhoneCode] },
          { model: MerchantTeam, required: false, through: { attributes: [] } },
          { model: MerchantRole, required: false, as: 'merUserRole', include: [MerchantPermissions], through: { attributes: [] } },
          { model: MerchantPermissions, through: { attributes: [] } }
        ];
      } else {
        this.request.body.include = [
          // { model: Merchant, through: { attributes: [] } },
          { model: MerchantUserRelation, where: { merchant_id: req.headers.merchantid }},
          { model: MerchantUserDetails },
          { model: MerchantUserMainAddress, required: false, where: { status: 1 } },
          { model: MerchantUserContact, include: [PhoneCode] },
          { model: MerchantTeam, through: { attributes: [] } },
          { model: MerchantRole, as: 'merUserRole', include: [MerchantPermissions], through: { attributes: [] } },
          { model: MerchantPermissions, through: { attributes: [] } }
        ];
      }

      this.request.body.nest = true;
      this.request.body.rawNest = true;
      this.request.requestType = 'return';
      super.view(this.request, this.response).then(async (results) => {
        let fresults = results.toJSON();
        delete this.request.requestType;
        if(fresults['merchant_user_relations'] && fresults['merchant_user_relations'][0]['superadmin'] == "1") {
          fresults['merUserRole'][0]= {name:"Superadmin"};
          fresults.superadmin = 1;
        }
        console.log(fresults)
        this.returnData(req, res, resolve, reject, null, fresults);
      }).catch((err) => {
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, err, []);
      });
    });
  }

  /**
   * View Merchant  User Details
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  getmerchant(req, res) {
    return new Promise(async (resolve, reject) => {

      this.request = req;
      this.response = res;
      this.request.body.where = {
        id: this.request.body.id ? this.request.body.id : '',
      }
      this.request.body.include = [
        {
          model: Merchant,
          include: {
            model: MerchantDetails
          }
        }
      ];
      this.request.body.nest = true;
      this.request.body.rawNest = true;
      this.request.requestType = 'return';

      this.Modal = MerchantUser

      super.view(this.request, this.response).then(async (results) => {
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, null, results);
      }).catch((err) => {
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, err, []);
      });
    });
  }

  /**
  * Merchant User Update
  * @param  {object} req
  * @param  {object} res
  * @return  {object} Promise
  */

  update(req, res) {
    return new Promise(async (resolve, reject) => {
      this.Modal = MerchantUser
      this.request = req;
      this.response = res;
      this.request.requestType = 'return';

      const file = this.request.files;

      if (req.body && req.body.data && typeof req.body.data === "string") {
        this.request.body = JSON.parse(req.body.data);
      }

      if (!AppConstant.S3IMAGEUPLOAD) {
        if (file && Object.keys(file).length !== 0) {
          const bucket = {
          };
          const fileUploadResponse = await super.fileUploadS3(
            file,
            bucket,
            process.env.S3BUCKETPROFILE,
            true
          );
          if (fileUploadResponse.length > 0) {
            this.request.body["profile_pic"] = fileUploadResponse[0].filename;
          }
        }
      } else {

        if (file && Object.keys(file).length !== 0) {
          const bucket = {
            Bucket: process.env.S3BUCKET + '/' + process.env.S3BUCKETPROFILE,
          };
          const fileUploadResponse = await super.fileUploadS3(file, bucket, process.env.S3PROFILEBUCKETURL, false);
          if (this.request.body.profile_pic != null ||
            this.request.body.profile_pic != '' || this.request.body.profile_pic != undefined) {
            const params = {
              Bucket: process.env.S3BUCKET + '/' + process.env.S3BUCKETPROFILE,
              Key: this.request.body.profile_pic,
            };

            super.deleteS3Image(params);
          }
          // if (Array.isArray(fileUploadResponse) && fileUploadResponse.length > 0) {
          //   this.request.body['profile_pic'] = fileUploadResponse[0].filename;
          // }

          // if (this.request.body.profile_pic != null ||
          //   this.request.body.profile_pic != '' || this.request.body.profile_pic != undefined) {
          //   const params = {
          //     Bucket: process.env.S3BUCKET + '/' + process.env.S3BUCKETPROFILE,
          //     Key: this.request.body.profile_pic,
          //   };
          //   super.deleteS3Image(params);
          // }

          if (Array.isArray(fileUploadResponse) && fileUploadResponse.length > 0) {
            this.request.body['profile_pic'] = fileUploadResponse[0].filename;
          }

        }
      }

      let merchantUserId = this.request.body.id;
      super.update(this.request, this.response)
        .then(async (data) => {

          if (this.request.body.merchant_user_details.hiring_date == "") {
            delete this.request.body.merchant_user_details.hiring_date
          }

          if (this.request.body.merchant_user_details != undefined) {
            let merchantDetail = await MerchantUserDetails.count({ where: { 'merchantUserId': merchantUserId } });

            if (merchantDetail > 0) {
              await MerchantUserDetails.update(this.request.body.merchant_user_details, { where: { 'merchantUserId': merchantUserId } });
            } else {
              let merchantDetail = await MerchantUserDetails.findOne({ where: { merchant_id: req.headers.merchantid }, order: [['id', 'DESC']] })

              this.request.body.merchant_user_details.merchantUserId = merchantUserId;
              this.request.body.merchant_user_details.merchant_id = req.headers.merchantid;
              this.request.body.merchant_user_details.manual_inc_id = merchantDetail != null ? merchantDetail.manual_inc_id + 1 : 1;
              await MerchantUserDetails.create(this.request.body.merchant_user_details, { where: { 'merchantUserId': merchantUserId } });

            }
          }
          await MerchantUserContact.destroy({ where: { merchantUserId: merchantUserId } });
          if (this.request.body.merchant_user_contact_numbers != undefined && this.request.body.merchant_user_contact_numbers.length > 0) {
            let merchant_user_contact_numbers = this.request.body.merchant_user_contact_numbers;
            merchant_user_contact_numbers.forEach(element => {
              element.merchantUserId = merchantUserId,
              delete element.id
              delete element.created_at
              delete element.updated_at
            });
            await MerchantUserContact.bulkCreate(merchant_user_contact_numbers, { returning: true });
          }
          await MerchantTeamUsers.destroy({ where: { merchantUserId: merchantUserId } });
          if (this.request.body.merchant_team_users != undefined && this.request.body.merchant_team_users.length > 0) {
            let merchant_team_users = this.request.body.merchant_team_users;
            merchant_team_users.forEach(element => {
              element.merchantUserId = merchantUserId,
                delete element.id
              delete element.created_at
              delete element.updated_at
            });
            await MerchantTeamUsers.bulkCreate(merchant_team_users, { returning: true });
          }
          await MerchantUserRelation.destroy({ where: { merchantUserId: merchantUserId, merchantId: this.request.merchantId } });
          if (this.request.body.merchant_user_relations != undefined && this.request.body.merchant_user_relations.length > 0) {
            let merchant_user_relations = this.request.body.merchant_user_relations;
            merchant_user_relations.forEach(element => {
              element.merchantUserId = merchantUserId,
                delete element.id
              delete element.created_at
              delete element.updated_at
            });
            await MerchantUserRelation.bulkCreate(merchant_user_relations, { returning: true });
          }
          await MerchantUserPermissions.destroy({ where: { merchantUserId: merchantUserId }, force: true });
          if (this.request.body.merchant_users_permissions != undefined && this.request.body.merchant_users_permissions.length > 0) {
            let merchant_users_permissions = this.request.body.merchant_users_permissions;
            await merchant_users_permissions.forEach(async (element) => {
              element.merchantUserId = merchantUserId
            });
            await MerchantUserPermissions.bulkCreate(merchant_users_permissions, { returning: true });
          }
          await MerchantUserMainAddress.destroy({ where: { merchantUserId: merchantUserId }, force: true });
          if (this.request.body.merchant_user_address != undefined) {
            let merchant_user_address = this.request.body.merchant_user_address;
            merchant_user_address.forEach(element => {
              element.merchantUserId = merchantUserId
              element.status = 1
              delete element.id
            });
            await MerchantUserMainAddress.bulkCreate(merchant_user_address, { returning: true });
          }


          delete this.request.requestType;
          this.returnData(req, res, resolve, reject, null, data);
        }).catch((err) => {
          this.returnData(req, res, resolve, reject, err, []);
        });

    });
  }

  /**
 * Delete Mechant User And User's Data
 * @param  {object} req
 * @param  {object} res
 * @return  {object} Promise
 */
  delete(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      let merchantUserId = this.request.params.id
      MerchantUserDetails.destroy({ where: { merchantUserId: merchantUserId } });
      MerchantTeamUsers.destroy({ where: { merchantUserId: merchantUserId } });
      const merchantUserRelationData =  await MerchantUserRelation.findOne({ where: { merchantUserId: merchantUserId, merchantId: this.request.merchantId } });
      if(merchantUserRelationData.stripeSubscriptionId) {
        const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
        // await stripe.subscriptions.del(merchantUserRelationData.stripeSubscriptionId);
        await stripe.subscriptions.update(merchantUserRelationData.stripeSubscriptionId, {cancel_at_period_end: true});
      }
      MerchantUserRelation.destroy({ where: { merchantUserId: merchantUserId, merchantId: this.request.merchantId } });
      MerchantUserContact.destroy({ where: { merchantUserId: merchantUserId } });
      delete this.request.requestType;
      ResponseModule.respSuccess(req, res, this.request.params.id);
    });
    // return new Promise(async (resolve, reject) => {
    //   this.Modal = MerchantUser
    //   this.request = req;
    //   this.response = res;
    //   this.request.requestType = 'return';
    //   this.request.body.filter = { id: this.request.params.id };
    //   let merchantUserId = this.request.params.id
    //   super.delete(this.request, this.response)
    //     .then(async (data) => {
    //       MerchantUserDetails.destroy({ where: { merchantUserId: merchantUserId } });
    //       MerchantTeamUsers.destroy({ where: { merchantUserId: merchantUserId } });

    //       //unsubscribe the email from the scripe 
    //       const merchantUserRelationData =  await MerchantUserRelation.findOne({ where: { merchantUserId: merchantUserId, merchantId: this.request.merchantId } });
    //       if(merchantUserRelationData.stripeSubscriptionId) {
    //         const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    //         // await stripe.subscriptions.del(merchantUserRelationData.stripeSubscriptionId);
    //         await stripe.subscriptions.update(merchantUserRelationData.stripeSubscriptionId, {cancel_at_period_end: true});
    //       }
    //       MerchantUserRelation.destroy({ where: { merchantUserId: merchantUserId, merchantId: this.request.merchantId } });
    //       MerchantUserContact.destroy({ where: { merchantUserId: merchantUserId } });
    //       delete this.request.requestType;
    //       this.returnData(req, res, resolve, reject, null, data);
    //     }).catch((err) => {
    //       this.returnData(req, res, resolve, reject, err, []);
    //     });
    // });
  }
  /**
   * Delete Invited Mechant User And User's Data
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
  */
  invitedDelete(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      console.log(this.request.params.id, this.request.params.merchantId)
      await MerchantInviteUsers.destroy({ where: { id: this.request.params.id, merchantId: this.request.params.merchantId } });
      ResponseModule.respSuccess(req, res, this.request.params.id);
    });
  }


  // delete(req, res) {
  //   return new Promise((resolve, reject) => {
  //     this.request = req;
  //     this.response = res;
  //     this.request.body.where = {
  //       id: this.request.params ? this.request.params.id : '',
  //     }
  //     this.request.body.include = [
  //       { model: MerchantUserDetails },
  //       { model: MerchantUserContact, include: [PhoneCode] },
  //       { model: MerchantTeam, through: { attributes: [] } },
  //       { model: MerchantRole, include: [MerchantPermissions], through: { attributes: [] } }
  //     ];
  //     this.request.body.nest = true;
  //     this.request.body.rawNest = true;
  //     this.request.requestType = 'return';
  //     super.delete(this.request, this.response).then(async (results) => {
  //       delete this.request.requestType;
  //       this.returnData(req, res, resolve, reject, null, results);
  //     }).catch((err) => {
  //       delete this.request.requestType;
  //       this.returnData(req, res, resolve, reject, err, []);
  //     });
  //   });
  // }

  /**
* Merchant User Update
* @param  {object} req
* @param  {object} res
* @return  {object} Promise
*/
  userDeactive(req, res) {
    return new Promise(async (resolve, reject) => {
      this.Modal = MerchantUserRelation
      this.request = req;
      this.response = res;
      this.request.requestType = 'return';
      const userId = this.request.body.user_id;
      const merchantId = this.request.headers.merchantid;

      
      MerchantUserRelation.update(
        this.request.body,
        { where: { user_id: userId , merchant_id: merchantId} } 
      )
        .then(async (data) => {
          delete this.request.requestType;
             
          this.returnData(req, res, resolve, reject, null, data);
        })
        .catch((err) => {
        
          this.returnData(req, res, resolve, reject, err, []);
        });
      // super.update(this.request, this.response)
      //   .then(async (data) => {
      //     delete this.request.requestType;
      //     this.returnData(req, res, resolve, reject, null, data);
      //   }).catch((err) => {
      //     this.returnData(req, res, resolve, reject, err, []);
      //   });
    });
  }

  /**
   * resetPassword Update
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  resetPassword(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      const userData = await MerchantUser.findOne({ where: { email: this.request.body.email } });
      if (userData) {
        let stringToEncrypt = userData.email + '#' + this.request.merchantId + "#" + new Date().getTime();
        if (!this.request.merchantId) {
          stringToEncrypt = (Math.random() * 1000) + "#" + new Date().getTime();
        }
        const encrypt = this.encrypt(stringToEncrypt);
        await MerchantUser.update({ resetPassword: encrypt }, { where: { id: userData.id } })
        const emailData = {};
        emailData.template = "A - Password Reset Request";
        emailData.to = userData.email;
        emailData.templateProperties = {};
        emailData.templateProperties.firstName = userData.fname ? userData.fname : '' + ' ' + userData.lname ? userData.lname : '';
        emailData.templateProperties.forgotUrl = AppConstant.FRONTURL + "auth/update-password?reset=" + encrypt;
        this.sendEmail(emailData);
        ResponseModule.respSuccess(req, res, userData.email);
      } else {
        const customError = new Error('ValidationError');
        customError.name = 'ValidationError';
        customError.errors = [{
          'field': 'card',
          'path': 'card',
          'message': MessageModule.required('RECORDNOTEXIST', 'COMMON', '', ''),
        }];
        ResponseModule.respError(req, res, customError);
      }
    });
  }

  /**
   * updatePassword Update
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  updatePassword(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      if (this.request.body.reset) {
        bcrypt.genSalt(10, (err, salt) => {
          bcrypt.hash(this.request.body.password, salt, async (err, hash) => {
            const merchantUserData = await MerchantUser.findOne({ where: { resetPassword: this.request.body.reset.replace(/ /g, '+') } });
            if (merchantUserData) {
              await MerchantUser.update({ 'password': hash, 'resetPassword': '' }, { where: { id: merchantUserData.id } });
              ResponseModule.respSuccess(req, res, merchantUserData.email);
            } else {
              const customError = new Error('ValidationError');
              customError.name = 'ValidationError';
              customError.errors = [{
                'field': 'card',
                'path': 'card',
                'message': MessageModule.required('RECORDNOTEXIST', 'COMMON', '', ''),
              }];
              ResponseModule.respError(req, res, customError);
            }
          });
        });
      } else {
        bcrypt.genSalt(10, (err, salt) => {
          bcrypt.hash(this.request.body.password, salt, async (err, hash) => {
            await MerchantUser.update({ 'password': hash, 'resetPassword': '' }, { where: { id: this.request.body.id } });
            ResponseModule.respSuccess(req, res, 1);
          });
        });
      }
    });
  }

  /**
 * uploadProfileImage Image Update
 * @param  {object} req
 * @param  {object} res
 * @return  {object} Promise
 */

  uploadProfileImage(req, res) {
    return new Promise(async (resolve, reject) => {
      this.Modal = MerchantUser
      this.request = req;
      this.response = res;
      const file = this.request.files;
      if (!AppConstant.S3IMAGEUPLOAD) {
        if (file && Object.keys(file).length !== 0) {
          const bucket = {
            Bucket: process.env.S3BUCKET + '/' + process.env.S3BUCKETPROFILE,
          };
          const fileUploadResponse = await super.fileUploadS3(file, bucket, process.env.S3BUCKETPROFILE, true);
          if (fileUploadResponse.length > 0) {
            this.request.body['profile_pic'] = fileUploadResponse[0].filename;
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
            this.request.body['profile_pic'] = fileUploadResponse[0].filename;
          }
        }
      }
      super.update(this.request, this.response).then(async (data) => {
        if (data != null && Object.keys(file).length !== 0) {
          const params = {
            bucket_name: process.env.S3BUCKET + '/' + process.env.S3BUCKETPROFILE,
            file_name: data.profile_photo,
          };
          data.profile_pic = await super.getS3SignatureUrl(params);
        } else {
          data.profile_pic = profilePicURL;
          this.returnData(req, res, resolve, reject, null, data);
        }
      }).catch((err) => {
        this.returnData(req, res, resolve, reject, err, []);
      });
    });
  }

  /**
 * updateMerLanguage Image Update
 * @param  {object} req
 * @param  {object} res
 * @return  {object} Promise
 */

  updateMerLanguage(req, res) {
    return new Promise(async (resolve, reject) => {
      this.Modal = MerchantUser
      this.request = req;
      this.response = res;
      this.request.requestType = 'return';
      super.update(this.request, this.response).then(async (data) => {
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, null, data);
      }).catch((err) => {
        this.returnData(req, res, resolve, reject, err, []);
      });

    });
  }

  /**
* invitedUserList Image Update
* @param  {object} req
* @param  {object} res
* @return  {object} Promise
*/

  invitedUserList(req, res) {
    return new Promise(async (resolve, reject) => {
      this.Modal = MerchantInviteUsers
      this.request = req;
      this.response = res;

      this.request.body.nest = true;
      this.request.body.rawNest = true;
      this.request.body.sortField = 'created_at';
      this.request.body.sortOrder = 'desc';
      this.request.body.include = [
        MerchantRole
      ];

      this.request.body.where = {
        "merchantId": this.request.headers.merchantid
      };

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
* merchantUserList Image Update
* @param  {object} req
* @param  {object} res
* @return  {object} Promise
*/

  merchantUserList(req, res) {
    return new Promise(async (resolve, reject) => {
      this.Modal = MerchantUser
      this.request = req;
      this.response = res;
      const loginUserId = this.request.payload.id;
      MerchantUser.hasMany(MerchantUserRelation);
      this.request.requestType = 'return';
      this.request.body.distinct = 'merchant_users.email';
      this.request.body.distinct_col = 'email';
      this.request.body.include = [
        { model: MerchantUserRelation, attributes: ['merchantUserId'], where: { 'merchantId': this.request.merchantId } }];

      if (this.request.body.where?.status?.length) {
        this.request.body.include.push({ model: MerchantUserDetails, where: { merchant_id: this.request.merchantId } });
      }
      super.index(this.request, this.response).then(async (results) => {
        delete this.request.requestType;
        const resultData = {};
        let loginUserData = [];
        if (this.request.body.where?.status) {
          try {
            let query
            if (this.request.body.search != "") {
              query = {
                "id": loginUserId,
                [Op.Op.or]: [{
                  "email": {
                    [Op.Op.like]: '%' + this.request.body.search + '%'
                  }
                }]
              };
              console.log('aaa')
            }else {
              query = { "id": loginUserId };
            }
          loginUserData = await MerchantUser.findAll({
            where: query, include: [
              
              { model: MerchantUserDetails },
              { model: MerchantTeam, through: { attributes: [] } },
              { model: MerchantRole, required: false, as: 'merUserRole', through: { required: false, as: 'merchant_user_relations', where: { merchant_id: this.request.merchantId } } }
            ],
            query
          });
        } catch(err){
          console.log(err)
        }
        }
        resultData.users = loginUserData.concat(results);

        const merchantTags = await sequelizeCon.query("SELECT DISTINCT(merchant_customer_tags.name) as name FROM `merchant_customer_tags` LEFT JOIN merchant_customers_relations ON merchant_customers_relations.merchant_id = merchant_customer_tags.merchant_id WHERE merchant_customers_relations.merchant_id = " + this.request.merchantId, { type: QueryTypes.SELECT });
        resultData.tags = merchantTags ? merchantTags[0] : '';
        this.returnData(req, res, resolve, reject, null, resultData);

      }).catch((err) => {
        delete this.request.requestType;
        console.log(err);
        this.returnData(req, res, resolve, reject, err, []);
      });
    });
  }

  /* Update invited user email */
  updateInvitedUserEmail(req, res) {
    try {
      return new Promise(async (resolve, reject) => {
        this.request = req;
        this.response = res;

        let existEmail = await MerchantInviteUsers.count({
          where: { "email": this.request.body.email, "merchantId": this.request.merchantId, id: { [Op.Op.ne]: this.request.body.inviteUserId } }
        });


        if (existEmail == 0) {
          let query = { email: this.request.body.email, deleted_at: null }

          existEmail = await MerchantUser.count({
            include: [{
              model: MerchantUserDetails,
              where: {
                merchant_id: this.request.merchantId
              }
            }],
            where: query,
          })
        }

        //Email already exist check
        if (existEmail > 0) {
          const customError = new Error('ValidationError');
          customError.name = 'ValidationError';

          customError.errors = [{
            'field': 'email',
            'path': 'email',
            'message': MessageModule.required('EMAILALREADYEXIST', 'COMMON', '', ''),
          }];

          ResponseModule.respError(req, res, customError);

        } else {
          await MerchantInviteUsers.update({ 'email': this.request.body.email },
            {
              where: { 'id': this.request.body.inviteUserId }
            }).then(async (data) => {

              let result = await MerchantInviteUsers.findOne({
                where: { "id": this.request.body.inviteUserId }
              });

              this.returnData(req, res, resolve, reject, null, result);
            }).catch((err) => {
              this.returnData(req, res, resolve, reject, err, []);
            })
        }

      })

    } catch (e) {
      console.log(e);
    }
  }

  /*check email already ot not*/
  checkUserExist(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;

      let requestFor = this.request.body.type;
      let dataValue = this.request.body.value;
      let isValidEmail;
      let query;
      if (requestFor == "email") {
        query = { email: dataValue, "merchantId": this.request.body.merchantId, "deleted_at": null };
        // isValidEmail = this.request.body.value.match(
        //   /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
        // );
      isValidEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.(com|tech)$/.test(dataValue);
      const client = new NeverBounce({ apiKey: process.env.EMAIL_VALIDATION_API_KEY });
      const res= await client.single.check(req.body.value)
      if(res.response.result == 'invalid'){
        isValidEmail = false
      }
      } else {
        isValidEmail = true;

        if (this.request.body.userId != "") {
          query = { username: dataValue, "deleted_at": null, id: { [Op.Op.ne]: this.request.body.userId } };
        } else {
          query = { username: dataValue, "deleted_at": null };
        }
      }

      if (isValidEmail == false) {
        const customError = new Error('ValidationError');
        customError.name = 'ValidationError';

        customError.errors = [{
          'field': 'email',
          'path': 'email',
          'message': MessageModule.required('INCORRECTEMAIL', 'COMMON', ''),
        }];

        ResponseModule.respError(req, res, customError);
      } else {
        if (requestFor == "email") {
          await MerchantInviteUsers.count({
            where: query
          }).then(async (data) => {
            if (data) {
              const customError = new Error('ValidationError');
              customError.name = 'ValidationError';
              customError.errors = [{
                'field': 'email',
                'path': 'email',
                'message': MessageModule.required('EMAILALREADYEXIST', 'COMMON', '', ''),
              }];

              ResponseModule.respError(req, res, customError);
            } else {

              //check in merchant user table
              try {

                let query = '';
                if (this.request.body.userId != "") {
                  query = { email: dataValue, deleted_at: null, id: { [Op.Op.ne]: this.request.body.userId } }
                } else {
                  query = { email: dataValue, deleted_at: null }
                }

                let emailExist = await MerchantUser.count({
                  include: [{
                    model: MerchantUserRelation,
                    where: {
                      merchant_id: this.request.body.merchantId
                    }
                  }],
                  where: query,
                }).then(async (data) => {
                  if (data > 0) {
                    const customError = new Error('ValidationError');
                    customError.name = 'ValidationError';
                    customError.errors = [{
                      'field': 'email',
                      'path': 'email',
                      'message': MessageModule.required('EMAILALREADYEXIST', 'COMMON', '', ''),
                    }];

                    ResponseModule.respError(req, res, customError);
                  } else {
                    this.returnData(req, res, resolve, reject, null, data);
                  }
                })
              } catch (err) {
                console.log(err)
              }
            }
          }).catch((err) => {
            delete this.request.requestType;
            console.log(err);
            this.returnData(req, res, resolve, reject, err, []);
          });
        } else {
          delete query.id
          await MerchantUser.count({
            where: query
          }).then(async (data) => {
            if (data) {
              const customError = new Error('ValidationError');
              customError.name = 'ValidationError';
              customError.errors = [{
                'field': 'username',
                'path': 'username',
                'message': MessageModule.required('USERNAMEALREADYEXIST', 'COMMON', '', ''),
              }];

              ResponseModule.respError(req, res, customError);
            } else {
              this.returnData(req, res, resolve, reject, null, data);
            }
          }).catch((err) => {
            delete this.request.requestType;
            console.log(err);
            this.returnData(req, res, resolve, reject, err, []);
          });
        }
      }
    })
  }

  /*Reactivate user */
  reactivateUser(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;

      this.Modal = MerchantUserRelation
      this.request = req;
      this.response = res;
      this.request.requestType = 'return';
      const userId = this.request.body.user_id;
      const merchantId = this.request.headers.merchantid;

      
      MerchantUserRelation.update(
        this.request.body,
        { where: { user_id: userId , merchant_id: merchantId} } 
      )
        .then(async (data) => {
          delete this.request.requestType;
             
          this.returnData(req, res, resolve, reject, null, data);
        })
        .catch((err) => {
        
          this.returnData(req, res, resolve, reject, err, []);
        });

      // await MerchantUser.update({ 'status': 1, 'deactiveDate': null },
      //   {
      //     where: { 'id': this.request.body.id }
      //   }).then(async (data) => {
      //     this.returnData(req, res, resolve, reject, null, data);
      //   }).catch((err) => {
      //     this.returnData(req, res, resolve, reject, err, []);
      //   })
    })
  }
}

//Reactive user using queue
export function reactivatedThroughBullQueue(req, res) {
  return new Promise(async (resolve, reject) => {

    //Reactivate deactivate users with bull
    {
      let todayDate = moment().format('YYYY-MM-DD 00:00:00');

      let deactivateUsers = await MerchantUser.findAndCountAll({
        where: {
          deactiveDate: {
            [Op.Op.lte]: todayDate
          },
        },
        attributes: ["id"],
        raw: true
      });

      if (deactivateUsers.count > 0) {
        const reactivateQueue = new Bull('reactivate-queues__' + todayDate, process.env.ENV_REDIS_URL);
        // cron every day 3.15 a.m
        const job = await reactivateQueue.add(
          { "deactivateUsers": deactivateUsers.rows },
          {
            //repeat: { cron: '15 3 * * *' }
            repeat: { cron: '00 11 * * *' }
          }
        );

        let deactivateIds = [];

        reactivateQueue.process(async (job) => {
          let counter = 0;
          job.data.deactivateUsers.map(function (element) {
            deactivateIds.push(element.id);
            counter++;
          });

          if (counter == job.data.deactivateUsers.length) {

            await MerchantUser.update(
              { deactiveDate: null, status: 1 }, {
              where: {
                "id": deactivateIds
              },
              attributes: ["id"]
            });
          }

        });

        reactivateQueue.on("failed", (job, result) => {
          deactivateIds = [];
          job.remove();
          console.log(`Job failed with result ${result}`);
        });

        reactivateQueue.on("completed", async (job, result) => {
          deactivateIds = [];
          job.finished();
          job.remove();
        });
      }
    }
  });
}

