'use strict';
import bcrypt from 'bcryptjs';
import moment from 'moment';
import Op from 'sequelize';
import Stripe from 'stripe';
import Common from '../../common/controllers/common.controller.mjs';
import * as ResponseModule from '../../common/services/response.mjs';
import { MerchantUserRelation } from '../merchantUser/merchantUserRelation.model.mjs';
import { Merchant } from './merchant.model.mjs';
import { MerchantDetails } from './merchantDetails.model.mjs';
import { MerchantUserMainAddress } from '../merchantUser/merchantUserMainAddress.model.mjs';
import { AppConstant } from '../../common/utilities/app.constants.mjs';
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { Addon } from '../addon/addon.model.mjs';
import { Cities } from '../cities/cities.model.mjs';
import { Country } from '../country/country.model.mjs';
import { Coupon } from '../coupon/coupon.model.mjs';
import { Currency } from '../currency/currency.model.mjs';
import { CustomCostMeasurements } from '../custom-cost-values/customCostMeasurements.model.mjs';
import { CustomCostSymbols } from '../custom-cost-values/customCostSymbols.model.mjs';
import { FormContacts } from '../formContacts/formContacts.model.mjs';
import { Industry } from '../industry/industry.model.mjs';
import { Language } from '../language/language.model.mjs';
import { MerchantAddon } from '../merchant/merchantAddon.model.mjs';
import { MerchantInviteUsers } from '../merchant/merchantInviteUsers.model.mjs';
import { MerchantRole } from '../merchantRole/merchantRole.model.mjs';
import { MerchantRolePermission } from '../merchantRole/merchantRolePermission.model.mjs';
import { MerchantTeamUsers } from '../merchantUser/merchantTeamUsers.model.mjs';
import { MerchantUser } from '../merchantUser/merchantUser.model.mjs';
import { Plan } from '../plan/plan.model.mjs';
import { PlanPrice } from '../plan/planprice.model.mjs';
import { State } from '../state/state.model.mjs';
import { TimeZone } from '../timeZone/timezone.model.mjs';
import { MerchantBillingAddress } from './merchantBillingAddress.model.mjs';
import { MerchantClauses } from './merchantClauses.model.mjs';
import { MerchantContact } from './merchantContacts.model.mjs';
import { MerchantCurrency } from './merchantCurrency.model.mjs';
import { MerchantCustomCosts } from './merchantCustomCosts.model.mjs';
import { MerchantDefaultCurrency } from './merchantDefaultCurrency.model.mjs';
import { MerchantDNS } from './merchantDNS.model.mjs';
import { MerchantDocuments } from './merchantDocuments.model.mjs';
import { MerchantDomainSettings } from './merchantDomainSettings.model.mjs';
import { MerchantMailingAddress } from './merchantMailingAddress.model.mjs';
import { MerchantSocialLink } from './merchantSocialLink.model.mjs';
import { TaskType } from '../taskType/tasktype.model.mjs';
import { MerchantUserDetails } from './../merchantUser/merchantUserDetails.model.mjs';
import { TaskStatus } from '../task/task_status_user.model.mjs';

import referralCodeGenerator from 'referral-code-generator'
import { CouponPlan } from '../coupon/couponplan.model.mjs';
import { MerchantModule } from '../plan/merchantmodule.model.mjs';
import { PlanAddon } from '../addon_plan/addonplan.model.mjs';
import NeverBounce from 'neverbounce';
import axios from 'axios';
import { MerchantCouponCode } from './merchantCouponCode.model.mjs';
import { widgetsModules } from '../widgets/widgets_modules.model.mjs';
import { merchantWidgets } from '../widgets/merchant_widgets.model.mjs';
import { widgets } from '../widgets/widgets.model.mjs';
import { AddonPlan } from '../addon_plan/planaddon.model.mjs';
import cron from 'node-cron';

/**
 * A class that can return the number 10
 */
export default class MerchantController extends Common {
  constructor() {
    super(Merchant);
    this.cronJobs = [];
    this.isInvoiceSent = false;
    this.create = this.create.bind(this);
    this.index1 = this.index1.bind(this);
    this.view = this.view.bind(this);
    this.delete = this.delete.bind(this);
    this.onboarding = this.onboarding.bind(this);
    this.update = this.update.bind(this);
    this.updateMerchantProfile = this.updateMerchantProfile.bind(this);
    this.merchantRoles = this.merchantRoles.bind(this);
    this.uploadProfileImage = this.uploadProfileImage.bind(this);
    this.merchantProfile = this.merchantProfile.bind(this);
    this.uploadCoverImage = this.uploadCoverImage.bind(this);
    this.completeregistration = this.completeregistration.bind(this);
    this.getinvoice = this.getinvoice.bind(this);
    this.gettransactions = this.gettransactions.bind(this);
    this.addcreditcard = this.addcreditcard.bind(this);
    this.getcustomercard = this.getcustomercard.bind(this);
    this.deletecustomercards = this.deletecustomercards.bind(this);
    this.updateMerchantPlan = this.updateMerchantPlan.bind(this);
    this.sendInvitationToUser = this.sendInvitationToUser.bind(this);
    this.deleteMerchantInviteUser = this.deleteMerchantInviteUser.bind(this);
    this.deleteMerchantUser = this.deleteMerchantUser.bind(this);
    this.updateMerchantAddressFormate = this.updateMerchantAddressFormate.bind(this);
    this.addMerchantCurrencyConversion = this.addMerchantCurrencyConversion.bind(this);
    this.removeMerchantCurrencyConversion = this.removeMerchantCurrencyConversion.bind(this);
    this.addMerchantCurrency = this.addMerchantCurrency.bind(this);
    this.removeMerchantCurrency = this.removeMerchantCurrency.bind(this);
    this.changeStartingDay = this.changeStartingDay.bind(this);
    this.uploadMerchantDocument = this.uploadMerchantDocument.bind(this);
    this.addMerchantClauses = this.addMerchantClauses.bind(this);
    this.removeMerchantClauses = this.removeMerchantClauses.bind(this);
    this.removeDocument = this.removeDocument.bind(this);
    this.updateMerchantClauses = this.updateMerchantClauses.bind(this);
    this.addMerchantCustomCost = this.addMerchantCustomCost.bind(this);
    this.getCustomCostMeasurements = this.getCustomCostMeasurements.bind(this)
    this.getCustomCostSymbols = this.getCustomCostSymbols.bind(this)
    this.setdefaultcard = this.setdefaultcard.bind(this)
    this.addCustomCostMeasurements = this.addCustomCostMeasurements.bind(this)
    this.addCustomCostSymbols = this.addCustomCostSymbols.bind(this)
    this.removeCustomCostMeasurements = this.removeCustomCostMeasurements.bind(this)
    this.removeCustomCostSymbols = this.removeCustomCostSymbols.bind(this)
    this.couponVerify = this.couponVerify.bind(this)

    this.webhook = this.webhook.bind(this);

    this.removeMerchantCustomCost = this.removeMerchantCustomCost.bind(this);
    this.getDateTime = this.getDateTime.bind(this);
    this.users = this.users.bind(this);
    this.findMerchant = this.findMerchant.bind(this);
    this.activeInvitedUser = this.activeInvitedUser.bind(this);
    this.reSendEmail = this.reSendEmail.bind(this);
    this.getMerchantDetails = this.getMerchantDetails.bind(this);
    this.merchantinfo = this.merchantinfo.bind(this);
    this.viewPath = '../app/frontend/v1/view/pages/merchant';

    Merchant.belongsToMany(MerchantUser, { through: "merchant_user_relations" });

    this.stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

    this.arrTeamSize = ['','Just me', '1 - 10','11 - 50','51 - 200', '200+'];
    this.arrQuoteSize = ['I do not send quotes','1 - 50', '51 - 100','101 - 200','200+'];
    this.arrLeadSize = ['I do not create leads','1 - 50', '51 - 100','101 - 200','200+'];  
  }


  /**
   * Goal List
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */

index1(req, res) {
  return new Promise(async (resolve, reject) => {
    console.log('ddddddddddddddddddddddddddddddddddddddd')
    this.request = req;
    this.response = res;
    console.log('uuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuu')
  
    this.returnData(req, res, resolve, reject, null, []);

  });
}

  /**
   * Merchant Insert
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  webhook(req, res) {
    return new Promise(async (resolve, reject) => {

      console.log('>>>>>>>>>>>>>>>>>>>>>>>>>>>>> stripe webhook >>>>>>>>>>>>>>>>>>>>>>>>>>>>>');
      console.log(req.body);
      const event = req.body;
      console.log('>>>>>>>>>>>>>>>>>>>>>>>>>>>>> event stripe webhook ' + event.type + '>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>');
      const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);     
      // event.data.object.id = 'sub_1NOGNHBuv0ATMfMvpjArEmvj';
      const today = moment(new Date()).format('YYYY-MM-DD');
      if(event.type == 'invoice.payment_failed') {
        const stripeCustomerId = event.data.object.customer;
        const merchantData = await Merchant.findOne({include: [PlanPrice], where: {stripeCustomerId: stripeCustomerId}});
        // const planDetails = await Plan.findOne({ where: { id: merchantData.plan_price.planId } });
        const merchantSuperadminUserRelationData = await MerchantUserRelation.findOne({include: MerchantUser, where: {merchantId: merchantData.merchantId, superadmin: 1}});
        const emailData = {};
        emailData.template = merchantSuperadminUserRelationData?.merchant_user?.languageId == "2" ? "6.2 - Recordatorio: El pago de tu suscripción a Osmos CRM ha fallado" : "6.2 - Reminder:  Your payment for your subscription to Osmos CRM failed";
        emailData.to = merchantSuperadminUserRelationData?.merchant_user?.email;
        emailData.templateProperties = {};
        emailData.templateProperties.person = {};
        emailData.templateProperties.person.firstName = merchantSuperadminUserRelationData?.merchant_user?.fname;
        this.sendEmail(emailData);
        ResponseModule.respSuccess(req, res, {});
      } else {        
        const merchantUserRelationData = await MerchantUserRelation.findOne({where: {stripeSubscriptionId: event.data.object.subscription}});
        let merchantSuperadminUserRelationData;
        
        MerchantAddon.belongsTo(Addon);
        const merchantAddoneData = await MerchantAddon.findOne({include: [Addon], where: {stripeSubscriptionId: event.data.object.subscription}});        
        let merchantData;
        if(merchantUserRelationData) {
          merchantData = await Merchant.findOne({where: {id: merchantUserRelationData.merchantId}});
          merchantSuperadminUserRelationData = await MerchantUserRelation.findOne({include: MerchantUser, where: {merchantId: merchantUserRelationData.merchantId, superadmin: 1}});
        }
        
        if(merchantAddoneData) {
          merchantData = await Merchant.findOne({where: {id: merchantAddoneData.merchantId}});
        }

        if(merchantUserRelationData || merchantAddoneData) { 
          if(merchantData.invoice_email_sent != today) {
            await MerchantUserRelation.update({stripe_subscription_data: ''}, {where: {merchantId: merchantData.id}});
            await MerchantAddon.update({stripe_subscription_data: ''}, {where: {merchantId: merchantData.id}});
            await Merchant.update({invoice_email_sent: today}, {where: {id: merchantData.id}});
          }
          
          if(merchantUserRelationData) {
            await MerchantUserRelation.update({stripe_subscription_data: JSON.stringify(req.body)}, {where: {merchantId: merchantData.id, merchantUserId: merchantUserRelationData.merchantUserId}});  
          }
          if(merchantAddoneData) {
            await MerchantAddon.update({stripe_subscription_data: JSON.stringify(req.body)}, {where: {id: merchantAddoneData.id}});  
          }
        }

        if(merchantData) {          
          let summary = '';
          let charges = '';
          let totalPaid = 0;
          let receipt_number = '';
          let card_last_4 = '';
          const merchantAddoneAllData = await MerchantAddon.findAll({where: {merchantId: merchantData.id, stripe_subscription_data: ''}});
          const merchantUserRelationAllData = await MerchantUserRelation.findAll({where: {merchantId: merchantData.id, stripe_subscription_data: ''}});
          if(merchantAddoneAllData.length <= 0 && merchantUserRelationAllData.length <= 0) {

            const merchantAddoneAllDataLoop = await MerchantAddon.findAll({include: [Addon], where: {merchantId: merchantData.id}});
            const merchantUserRelationAllDataLoop = await MerchantUserRelation.findAll({include: [MerchantUser],where: {merchantId: merchantData.id}});
            for(let i=0; i<merchantAddoneAllDataLoop.length;i++) {
              if(merchantAddoneAllDataLoop[i].stripe_subscription_data != '') {
                if(merchantAddoneAllDataLoop[i].stripe_subscription_data != '' && merchantAddoneAllDataLoop[i].stripe_subscription_data != null) {
                  const stripeObj = JSON.parse(merchantAddoneAllDataLoop[i].stripe_subscription_data);
                  try {
                    summary = summary + '<br /><a target="_blank" href="'+stripeObj.data.object.hosted_invoice_url+'">'+merchantAddoneAllDataLoop[i]?.addon?.name+'</a>';
                    charges = charges + '<br />'+'$'+(stripeObj.data.object.amount_paid/100).toFixed(2) +'</a>';                    
                    totalPaid = totalPaid + (stripeObj.data.object.amount_paid/100);
                    if(!receipt_number) {
                      receipt_number =  stripeObj.data.object.number;
                    }
                    if(!card_last_4) {
                      const stripeCharge = await stripe.charges.retrieve(
                        stripeObj.data.object.charge
                      );
                      card_last_4 = stripeCharge?.payment_method_details?.card?.brand + " - " + stripeCharge?.payment_method_details?.card?.last4;
                    }
                    
                  } catch (err) {
                    console.error(err);
                  }                    
                }
              }
            }

            for(let i=0; i<merchantUserRelationAllDataLoop.length;i++) {
              if(merchantUserRelationAllDataLoop[i].stripe_subscription_data != '' && merchantUserRelationAllDataLoop[i].stripe_subscription_data != null) {
                const stripeObj = JSON.parse(merchantUserRelationAllDataLoop[i].stripe_subscription_data);
                  summary = summary + '<br /><a target="_blank" href="'+stripeObj.data.object.hosted_invoice_url+'">'+merchantUserRelationAllDataLoop[i]?.merchant_user?.email + '  (' + merchantUserRelationAllDataLoop[i]?.merchant_user?.fname + ' ' + merchantUserRelationAllDataLoop[i]?.merchant_user?.lname + ')' + '</a>';
                  charges = charges + '<br />'+'$'+(stripeObj.data.object.amount_paid/100).toFixed(2);
                  totalPaid = totalPaid + (stripeObj.data.object.amount_paid/100);
                  // receipt_number =  stripeObj.data.object.number; 
                  if(!receipt_number) {
                    receipt_number =  stripeObj.data.object.number;
                  }
                  if(!card_last_4) {
                    const stripeCharge = await stripe.charges.retrieve(
                      stripeObj.data.object.charge
                    );
                    card_last_4 = stripeCharge?.payment_method_details?.card?.brand + " - " + stripeCharge?.payment_method_details?.card?.last4;
                  }              
              }
            }

            const emailData = {};
            emailData.template =  merchantSuperadminUserRelationData?.merchant_user?.languageId == '2' ?  "Recibo de Pago" : "Payment Receipt";            
            emailData.to = merchantSuperadminUserRelationData?.merchant_user?.email;            
            emailData.templateProperties = {};
            emailData.templateProperties.person = {};
            emailData.templateProperties.person.summary = summary;
            emailData.templateProperties.person.charges = charges;
            emailData.templateProperties.person.receipt_number = receipt_number;
            emailData.templateProperties.person.amount_paid = '$'+totalPaid.toFixed(2);
            emailData.templateProperties.person.total_charged = '$'+totalPaid.toFixed(2);
            emailData.templateProperties.person.paid_date = moment(new Date()).format('MMMM DD, YYYY');
            emailData.templateProperties.person.card_last_4 = card_last_4;            
            this.sendEmail(emailData);
          }
        }

        // Merchant.update(req)
        ResponseModule.respSuccess(req, res, {});
      }
    })
  }
  /**
   * Merchant Insert
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  create(req, res) {
    return new Promise((resolve, reject) => {
      const client = new NeverBounce({ apiKey: process.env.EMAIL_VALIDATION_API_KEY });
      if (req?.body?.data) {
        req.body = JSON.parse(req.body.data)
      }
      client.single.check(req.body.email).then(
        async result => {
          console.log(result.getResult(),'result.getResult()result.getResult()')
          if (result.getResult() == 'valid' || result.getResult() =='catchall' || result.getResult() =='accept all') {
            this.request = req;
            this.response = res;
            this.request.requestType = 'return';
            let validCoupon = true;
            let continueProcess = true;
            let couponData;
            let errorMessage = MessageModule.required('INVALIDCOUPONCODE', 'COMMON', '', '');
            const today = moment(new Date()).format('YYYY-MM-DD');
            if (this.request.body.coupon) {
              couponData = await Coupon.findOne({ where: { coupon_code: this.request.body.coupon } });
              // const usedCoupon = await Merchant.count({ where: { coupon: this.request.body.coupon }});
              const usedCouponCount = couponData?.used_qty;
              if (!couponData) {
                validCoupon = false;
              } else {
                if (usedCouponCount >= couponData.quantity) {
                  validCoupon = false;
                  errorMessage = MessageModule.required('COUPONUSED', 'COMMON', '', '');
                }
                if (couponData.start_date && couponData.start_date > today) {
                  validCoupon = false;
                  errorMessage = MessageModule.required('COUPONNOTACTIVATEYET', 'COMMON', '', '');
                }
                if (couponData.end_date && couponData.end_date < today) {
                  validCoupon = false;
                  errorMessage = MessageModule.required('COUPONEXPIRED', 'COMMON', '', '');
                }
              }
            }

            if (validCoupon && continueProcess) {
              if (req.body && req.body.data && typeof req.body.data === "string") {
                this.request.body = JSON.parse(req.body.data);
                // File Upload Code Start
                const file = this.request.files;
                this.request.requestType = 'return';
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
                      this.request.body.profile_pic = fileUploadResponse[0].filename;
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
                      this.request.body.profile_pic = fileUploadResponse[0].filename;
                    }
                  }
                }
                this.request.body.additionalData = JSON.stringify(this.request.body);
              } else {
                const existUser = await MerchantUser.findOne({ where: this.request.headers.merchantid?{ email: this.request.body.email , merchant_id: this.request.headers.merchantid}:{ email: this.request.body.email}});
                if (existUser) {
                  continueProcess = false;
                  const customError = new Error('ValidationError');
                  customError.name = 'ValidationError';
                  customError.errors = [{
                    'field': 'coupon',
                    'path': 'coupon',
                    'message': MessageModule.required('EMAILALREADYEXIST', 'COMMON', '', ''),
                  }];
                  ResponseModule.respError(req, res, customError);
                }
              }
              let languageId = 1;
              if (this.request?.body?.user_language) {
                languageId = (await Language.findOne({ where: {locale: this.request?.body?.user_language} }))?.id || 1
              }
              if (continueProcess) {
                if (this.request.body.coupon) {
                  couponData = await Coupon.findOne({ where: { coupon_code: this.request.body.coupon } });
                  await Coupon.update({ 'used_qty': couponData.used_qty + 1 }, { where: { id: couponData.id } })
                }
                if(this.request?.body?.merchantId){
                  this.request.body.merchantId = this.request?.body?.merchantId;
                }
                else if(this.request.headers.merchantid){
                  this.request.body.merchantId = this.request.headers.merchantid;
                }
                await MerchantInviteUsers.destroy({ where: { email: this.request.body.email, merchantId: this.request.body.merchantId ? this.request.body.merchantId : '' } });
                const stringToEncrypt = this.request.body.email + '#' + (Math.random() * 1000) + "#" + new Date().getTime();
                const encrypt = this.encrypt(stringToEncrypt);
                this.request.body.verificationToken = encrypt;
                await MerchantInviteUsers.create(this.request.body).then(async (results) => {
                  //we are saving merchant here and setting the status 5 so when converting user to permanent then update that to 1
                  if (this.request.body.merchant_user_address != undefined) {
                    let merchant_user_address = this.request.body.merchant_user_address;
                    merchant_user_address.forEach(element => {
                      element.merchant_invite_user_id = results.id
                      element.status = 5
                      delete element.id
                    });
                    await MerchantUserMainAddress.bulkCreate(merchant_user_address, { returning: true });
                  }
                  
                  let roleName = "Superadmin";
                  if(this.request.body.roleId) {
                    const merchantRoles = await MerchantRole.findOne({ where: { id: this.request.body.roleId}});
                    roleName = merchantRoles?.name;
                  }

                  let merchantData;
                  if(this.request.body.merchantId) {
                    const include = [
                      // { model: MerchantUser, include: { model: MerchantRole, as: 'merchant_roles_cd'} },
                      { model: MerchantDetails, include: [TimeZone, Country] },
                      { model: MerchantContact },
                      { model: Industry },        
                      { model: PlanPrice, include: Plan }
                    ];
                    merchantData = await Merchant.findOne({where: {id: this.request.body.merchantId}, include : include});
                    const merchantSuperadminUserRelationData = await MerchantUserRelation.findOne({include: MerchantUser, where: {merchantId: this.request.body.merchantId, superadmin: 1}});  
                    languageId = merchantSuperadminUserRelationData?.merchant_user?.languageId;
                  }

                  this.addPeopleToEncharge({
                    "name": this.request.body.fname + ' ' + this.request.body.lname,
                    "person": {
                      "email": this.request.body.email,                    
                    },
                    "user": {
                      "email": this.request.body.email,
                      "tags": "Osmos20",
                      "Role": roleName,
                      "Industry" : merchantData?.industry?.name,
                      "userId": this.request.body.merchantId ? 'Invite-' + this.request.body.merchantId + '-' + this.request.body.email : 'Invite-' + this.request.body.email,
                      "firstName":  this.request.body.fname,
                      "lastName": this.request.body.lname,                    
                      "loginURL": AppConstant.FRONTURL + "auth/create-password?u=" + encrypt,
                      "Active": 'false',
                      "Company": merchantData ? merchantData.business_name : this.request.body.business_name,
                      "Language": languageId
                    },       
                  });
                })
                const emailData = {};
                if(this.request.body.AssignNewUser) {
                  emailData.template = languageId == "2" ? "2.1 - Invitación a Unirte al Espacio de Trabajo de {{person.company}} " : "2.1 - Invitation to Join {{person.company}} Workspace";
                } else {
                  emailData.template = languageId == "2" ? "1 - Activar Cuenta Osmos" : "1 - Activate Osmos account";
                }
                emailData.to = this.request.body.email;
                emailData.templateProperties = {};
                emailData.templateProperties.person = {};
                emailData.templateProperties.person.email = this.request.body.email;
                emailData.templateProperties.person.firstName = this.request.body.fname ? this.request.body.fname : '' + ' ' + this.request.body.lname ? this.request.body.lname : '';
                emailData.templateProperties.loginURL = AppConstant.FRONTURL + "auth/create-password?u=" + encrypt;

                this.sendEmail(emailData);

                ResponseModule.respSuccess(req, res, this.request.body.email);
              }
            } else {
              const customError = new Error('ValidationError');
              customError.name = 'ValidationError';
              customError.errors = [{
                'field': 'coupon',
                'path': 'coupon',
                'message': errorMessage,
              }];
              ResponseModule.respError(req, res, customError);
            }
          } else {
            const customError = new Error('ValidationError');
            customError.name = 'ValidationError';
            customError.errors = [{
              'field': 'email',
              'path': 'email',
              'message': 'INVALIDEMAIL',
            }];
            ResponseModule.respError(req, res, customError);
          }
        },
        err => {
          // Errors are returned by the Promise in the form of rejection. To 
          // gracefully handle errors you can use a switch or if statements to 
          // catch specific error types.
          switch (err.type) {
            case NeverBounce.errors.AuthError:
              res.status(400).send({ error: 'unable to get data' })
              // The API credentials used are bad, have you reset them recently?
              break;
            case NeverBounce.errors.BadReferrerError:
              res.status(400).send({ error: 'unable to get data' })
              // The script is being used from an unauthorized source, you may need to
              // adjust your app's settings to allow it to be used from here
              break;
            case NeverBounce.errors.ThrottleError:
              res.status(400).send({ error: 'unable to get data' })
              // Too many requests in a short amount of time, try again shortly or adjust
              // your rate limit settings for this application in the dashboard
              break;
            case NeverBounce.errors.GeneralError:
              res.status(400).send({ error: 'unable to get data' })
              // A non recoverable API error occurred check the message for details
              break;
            default:
              // Other non specific errors
              res.status(400).send({ error: 'unable to get data' })
              break;
          }
        }
      );
    });
  }

  getCustomCostMeasurements(req, res) {
    this.request = req;
    this.response = res;
    CustomCostMeasurements.findAll({}).then(async (results) => {
      res.status(200).send({ data: results })
    }).catch((err) => {
      res.status(400).send({ error: 'unable to get data' })

    });
  }
  getCustomCostSymbols(req, res) {
    this.request = req;
    this.response = res;
    CustomCostSymbols.findAll().then(async (results) => {
      res.status(200).send({ data: results })
    }).catch((err) => {
      res.status(400).send({ error: 'unable to get data' })

    });
  }

  delete(req, res) {
    return new Promise(async (resolve, reject) => {
      const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);     
      Merchant.findOne({ where: { id: this.request.merchantId } }).then(async (results) => {
        const merchantUserRelationData = await MerchantUserRelation.findOne({ where: { merchantId: this.request.merchantId } });
        if (merchantUserRelationData) {
          for (let i = 0; i < merchantUserRelationData.length; i++) {
            await stripe.subscriptions.update(merchantUserRelationData[i].stripeSubscriptionId, { cancel_at_period_end: true });
            await MerchantUserRelation.destroy({ where: { id: merchantUserRelationData[i].id } });
          }
          const merchantAddons = await MerchantAddon.findAll({ where: { merchantId: this.request.merchantId } });
          for (let i = 0; i < merchantAddons.length; i++) {
            await stripe.subscriptions.update(merchantAddons[i].stripeSubscriptionId, { cancel_at_period_end: true });
            await MerchantAddon.destroy({ where: { id: merchantAddons[i].id } });
          }
        }

        await Merchant.destroy({ where: { id: this.request.merchantId } });

        ResponseModule.respSuccess(req, res, 1);
      }).catch((err) => {
        ResponseModule.respError(req, res, err.message);
      });
    });
  }

  addCustomCostMeasurements(req, res) {
    this.request = req;
    this.response = res;
    CustomCostMeasurements.create({
      ...this.request.body,
      merchantId: Number(this.request.body.merchant_id),
      createdAt: new Date(),
      updatedAt: new Date(),

    }).then(async (results) => {
      res.status(200).send(results)
    }).catch((err) => {
      res.status(400).send({ error: 'unable to get data' })

    });
  }

  addCustomCostSymbols(req, res) {
    this.request = req;
    this.response = res;
    CustomCostSymbols.create({
      ...this.request.body,
      merchantId: Number(this.request.body.merchant_id),
      createdAt: new Date(),
      updatedAt: new Date(),
    }).then(async (results) => {
      res.status(200).send(results)
    }).catch((err) => {
      res.status(400).send({ error: 'unable to get data' })

    });
  }

  removeCustomCostMeasurements(req, res) {
    this.request = req;
    this.response = res;

    CustomCostMeasurements.destroy({
      where: {
        merchantId: this.request.merchantId, id: Number(this.request.params.id)
      }
    }).then(async (results) => {
      res.status(200).send({ isSuccess: true })
    }).catch((err) => {
      res.sendStatus(500).send({ error: err })

    });

  }

  removeCustomCostSymbols(req, res) {
    this.request = req;
    this.response = res;

    CustomCostMeasurements.destroy({
      where: {
        merchantId: this.request.merchantId, id: Number(this.request.params.id)
      }
    }).then(async (results) => {
      res.status(200).send({ isSuccess: true })
    }).catch((err) => {
      res.sendStatus(500).send({ error: err })

    });
  }
  /**
   * Merchant Insert
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  onboarding(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      if (req.body && req.body.data && typeof req.body.data === "string") {
        this.request.body = JSON.parse(req.body.data);
      }
      this.request.requestType = 'return';
      let merchantUserId = this.request.payload.id;
      this.request.body.include = [MerchantDetails, MerchantContact, MerchantSocialLink];
      // Data Validation End

      // File Upload Code Start
      const file = this.request.files;
      if (req.body && req.body.data && typeof req.body.data === "string") {
        this.request.body = JSON.parse(req.body.data);
      }
      if (file && Object.keys(file).length !== 0) {
        if (!AppConstant.S3IMAGEUPLOAD) {
          const bucket = {};
          const fileUploadResponse = await super.fileUploadS3(
            file,
            bucket,
            process.env.S3BUCKETPROFILE,
            true
          );
          if (fileUploadResponse.length > 0) {
            this.request.body["profile_photo"] = fileUploadResponse[0].filename;
          }
        } else {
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

      this.request.body.onboarding = 1;
      // if (this.request.merchantId) {
      //   this.request.body.id = this.request.merchantId;
      //   super.update(this.request, this.response).then(async (data) => {
      //     delete this.request.requestType;
      //     this.returnData(req, res, resolve, reject, null, data);
      //     if (this.request.body.merchant_social_links != undefined) {
      //       const merchant_social_links = [];
      //       merchant_social_links.push(this.request.body.merchant_social_links);
      //       delete this.request.body.merchant_social_links;
      //       this.request.body.merchant_social_links = merchant_social_links;
      //     }

      //     if (this.request.body.merchant_contact_numbers != undefined) {
      //       const merchant_contact_numbers = [];
      //       merchant_contact_numbers.push(this.request.body.merchant_contact_numbers);
      //       delete this.request.body.merchant_contact_numbers;
      //       this.request.body.merchant_contact_numbers = merchant_contact_numbers;
      //     }
      // const merchants = await MerchantUser.findAll({
      //   where: {id: merchantUserId},
      //   raw: true,
      //   nest: true,
      //   include: [
      //     {
      //       model: Merchant,
      //       attributes: ['id', 'business_name', 'profile_photo', 'onboarding'],
      //       through: { attributes: ['role_id', 'superadmin'] }
      //     },
      //   ]
      // })
      // data.merchants = merchants;
      // console.log(data);
      //     await this.updateMemberExtraDetails();
      //     await MerchantUserRelation.create({ merchantUserId: merchantUserId, merchantId: data.id, roleId: 0, superadmin: 1 });
      //     if (this.request.body.merchants_users && this.request.body.merchants_users.length > 0) {
      //       if (this.inviteUser(this.request, this.response)) {
      //         delete this.request.requestType;
      //         this.returnData(req, res, resolve, reject, null, data);
      //       }
      //     } else {
      //       delete this.request.requestType;
      //       this.returnData(req, res, resolve, reject, null, data);
      //     }
      //   }).catch((err) => {
      //     this.returnData(req, res, resolve, reject, err, []);
      //   });
      // } else {
      this.request.body.mode_of_payment = 1;
      this.request.body.referral_refer = this.request.payload.referral;
      this.request.body.coupon = this.request.payload.coupon;
      let defaultPlan = await Plan.findOne({ where: { isDefault: 1 } });
      console.log(defaultPlan,'<<<<<<<<<zzzzzzzzzzzzzzzz>>>>>>>>>>>')
      let defaultPlanPrice = await PlanPrice.findOne({ where: { planId: defaultPlan?.id }, order: [['duration', 'asc']] });
      console.log(defaultPlanPrice, '<<<<<<<<<<<sssssssssssssss>>>>>>>>>>>>>')
      let couponData;

      if (this.request.body.couponVerifySuccess) {
        if (this.request.body.coupon_code && this.request.body.coupon_code != '') {          
          this.request.body.coupon = this.request.body.coupon_code;
        }
      }

      if (this.request.body.coupon) {
        couponData = await Coupon.findOne({ include: Plan, where: { coupon_code: this.request.body.coupon } });
        if (this.request.body.couponVerifySuccess) {
          await Coupon.update({ 'used_qty': couponData.used_qty + 1 }, { where: { id: couponData.id } });
        }
        if (couponData) {
          const couponPlans = await CouponPlan.findOne({ include: Plan, where: { couponId: couponData.id } });
          defaultPlan = couponPlans.plan;
          defaultPlanPrice = await PlanPrice.findOne({ where: { planId: couponPlans.plan.id, duration: 1 } });
        }
      }

      if (defaultPlan.freeTrial >= 0) {
        this.request.body.plan_end_date = this.addDays(defaultPlan.freeTrial);
        this.request.body.trial_end_date = this.addDays(defaultPlan.freeTrial);
        this.request.body.plan_start_date = this.addDays(defaultPlan.freeTrial + 1);
      } else {
        this.request.body.plan_end_date = this.addMonths(defaultPlan.duration);
        this.request.body.trial_end_date = this.addMonths(defaultPlan.duration);
        this.request.body.plan_start_date = this.addMonths(defaultPlan.duration);        
      }
      this.request.body.planPriceId = defaultPlanPrice.id;
      if (this.request.body.industryId == -1) {
        const industryData = await Industry.create({ name: this.request.body.merchant_details.industry_name, status: 1,isDefault:false });
        this.request.body.industryId = industryData.id;
      }

      super.create(this.request, this.response).then(async (data) => {
        // const merchantRole = await MerchantRole.findOne({ where: { name: 'Superadmin' } });
        await MerchantUserRelation.create({ merchantUserId: merchantUserId, merchantId: data.id, roleId:0, superadmin: 1 });
        await MerchantUser.update({ 'businessName': '', 'referral': '' }, { where: { id: merchantUserId } });
        if (this.request.body.merchant_details?.currency_id) {
          await MerchantDefaultCurrency.create({ merchantId: data.id, currencyId: this.request.body.merchant_details?.currency_id, default_set: 1 });
        }

        if(couponData) {
          // await MerchantCouponCode.          
          await MerchantCouponCode.create({ merchant_id: data.id, merchant_user_id: req.payload.id, coupon_id: couponData.id, coupon_code: couponData.coupon_code })
          this.addPeopleToEncharge({
            "user": {
              "userId": data.id + '-' + req.payload.id,
              "Coupon":couponData.coupon_code
            },       
          });
          await MerchantUser.update({ 'coupon': ''}, { where: { id: req.payload.id } });
          await Merchant.update({ 'coupon': ''}, { where: { id: data.id } });
      }

        // Assign merchant roles
        const merchantRoles = await MerchantRole.findAll({ where: { merchantId: 0}, order: [['sort_order', 'desc']], raw: true, nest: true });
        const merchantRolePermissionPromise = merchantRoles.map(async (result) => {
          const merchantRolePermission = await MerchantRolePermission.findAll({ where: { merchantRoleId: result.id }, raw: true, nest: true });
          const roleId = result.id;
          //result.id = '';
          delete result.id;
          result.merchantId = data.id;
          result.created_at = new Date()
          result.updated_at = new Date()

          const newMerchantRoledata = await MerchantRole.create(result);
          const merchantRolePermissoinPromise = merchantRolePermission.map(async (permissions) => {
            permissions.merchantRoleId = newMerchantRoledata.id;
            await MerchantRolePermission.create(permissions);
          })
          await Promise.all(merchantRolePermissoinPromise);
          if (this.request.body.merchant_invite_users && this.request.body.merchant_invite_users.length > 0) {
            const index = this.request.body.merchant_invite_users.findIndex((el) => {
              return el.roleId == roleId
            });
            if (index >= 0) {
              this.request.body.merchant_invite_users[index].roleId = newMerchantRoledata.id;
            }
          }
        })
        await Promise.all(merchantRolePermissionPromise);

        //Form Contact Basic Data
        const merchantFormContact = await FormContacts.findAll({ where: { merchantId: 0 }, raw: true, nest: true });
        const merchantFormContactPromise = merchantFormContact.map(async (formContactData) => {
          formContactData.merchantId = data.id;
          delete formContactData.id;
          delete formContactData.createdAt;
          delete formContactData.updatedAt;
          await FormContacts.create(formContactData);
        })
        await Promise.all(merchantFormContactPromise)
        
        

        //Add default task types to merchant
        const taskTypeDefaultData = await TaskType.findAll({ where: { merchantId: 0 }, raw: true, nest: true });
        const taskTypeDefaultDataPromise = taskTypeDefaultData.map(async (defaultData) => {
          defaultData.merchantId = data.id;
          delete defaultData.id
          delete defaultData.createdAt;
          delete defaultData.updatedAt;
          await TaskType.create(defaultData);
        })
        await Promise.all(taskTypeDefaultDataPromise);

        await TaskStatus.create({ name: 'In-progress', color: '#76FA34', status: 1, merchantId: data.id });
        await TaskStatus.create({ name: 'Needs Review', color: '#D6C71F', status: 1, merchantId: data.id });

        const widgetsDashboardModule = await widgetsModules.findOne({where: {name: 'Dashboard Modules'}});
        const widgetsData = await widgets.findAll({where: {slug: ['deals-by-type-and-stages','new-deals', 'won-deals', 'lost-deals', 'lead-count']}})
        const merchantWidgetsData = widgetsData.map((w, i) => (
          {
            order : i+1,
            merchant_user_id: data.id,
            widget_id: w.id,
            widget_module_id: widgetsDashboardModule?.id
          }
        ));
       await merchantWidgets.bulkCreate(merchantWidgetsData, { returning: true });
  

        // const merchantRoles = await this.MerchantRole.findAll({where: {merchantId: 0}});
        // console.log(merchantRoles)

        this.sendEmailToRod(data.id, req.payload.id, this.request.body);
        if (this.request.body.merchant_invite_users && this.request.body.merchant_invite_users.length > 0) {
          this.request.merchantId = data.id;
          console.log("ifffffffffffffffff", this.request.requestType);
          if (this.inviteUser(this.request, this.response)) {
            delete this.request.requestType;
            this.returnData(req, res, resolve, reject, null, data);
          }
        } else {
          console.log("elassssssssssssss", this.request.requestType);
          delete this.request.requestType;
          this.returnData(req, res, resolve, reject, null, data);
        }
      }).catch((err) => {
        console.log("ppppppppppppppperrrrrrrrrrr", err);
        this.returnData(req, res, resolve, reject, err, []);
      });
      // }
    });
  }

  /**
   * Goal Update
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  sendEmailToRod(merchantId, userId, postData) {
    return new Promise(async (resolve, reject) => {
      const arrTeamSize = ['','Just me', '1 - 10','11 - 50','51 - 200', '200+'];
      const arrQuoteSize = ['I do not send quotes','1 - 50', '51 - 100','101 - 200','200+'];
      const arrLeadSize = ['I do not create leads','1 - 50', '51 - 100','101 - 200','200+'];      
      const include = [
        // { model: MerchantUser, include: { model: MerchantRole, as: 'merchant_roles_cd'} },
        { model: MerchantDetails, include: [TimeZone, Country] },
        { model: MerchantContact },        
        { model: Industry },        
        { model: PlanPrice, include: Plan }
      ];
      const merchantInfo = await Merchant.findOne({where: {id: merchantId}, include : include});
      const merchantUserInfo = await MerchantUser.findOne({where: {id: userId}});    
      const emailData = {};
      emailData.template = "1 - Send Email To Admin";
      emailData.to = 'rod@osmoscloud.com';
      emailData.templateProperties = {};
      emailData.templateProperties.person = {};      
      emailData.templateProperties.person.Environment = process.env.NODE_ENV;
      emailData.templateProperties.person.Businessname = merchantInfo.business_name;
      emailData.templateProperties.person.Firstname = merchantUserInfo.fname + ' ' + merchantUserInfo.lname;
      emailData.templateProperties.person.Contactemail = merchantUserInfo.email;
      emailData.templateProperties.person.Industry = merchantInfo?.industry?.name;
      emailData.templateProperties.person.Teamsize = merchantInfo?.merchant_details ? arrTeamSize[merchantInfo?.merchant_details[0]?.team_size] : '';
      emailData.templateProperties.person.Quotesentpermonth = merchantInfo?.merchant_details ? arrQuoteSize[merchantInfo?.merchant_details[0]?.quotes_per_month] : '';
      emailData.templateProperties.person.Leadscreatedpermonth = merchantInfo?.merchant_details ? arrLeadSize[merchantInfo?.merchant_details[0]?.contacts_per_month] : '';
      emailData.templateProperties.person.Businessphonenumber = merchantInfo?.merchant_contact_numbers ? merchantInfo?.merchant_contact_numbers[0].mobile_number ? '+' + merchantInfo?.merchant_details[0]?.country?.phone_code + ' ' + merchantInfo?.merchant_contact_numbers[0].mobile_number: '' : '';
      emailData.templateProperties.person.Country = merchantInfo?.merchant_details ?  merchantInfo?.merchant_details[0]?.country ?  merchantInfo?.merchant_details[0]?.country?.name : '' : '';
      this.sendEmail(emailData);

      await this.addPeopleToEncharge({
        "type": "alias",
        "previousUserId": "Invite-" + merchantUserInfo.email,
        "user": {
          "previousUserId": "Invite-" + merchantUserInfo.email,
          "userId": merchantInfo.id + '-' + merchantUserInfo.id,
          "Language": merchantUserInfo?.languageId,
        },
      });

      this.addPeopleToEncharge({
        "name": merchantUserInfo.fname + ' ' + merchantUserInfo.lname,
        "person": {
          "email": merchantUserInfo.email,
          "Teamsize": merchantInfo?.merchant_details ? arrTeamSize[merchantInfo?.merchant_details[0]?.team_size] : ''
        },
        "user": {
          "email": merchantUserInfo.email,
          "tags": "Osmos20",
          "Role": "Superadmin",
          "userId": merchantInfo.id + '-' + merchantUserInfo.id,
          "firstName": merchantUserInfo.fname,
          "lastName": merchantUserInfo.lname,
          "phone": merchantInfo?.merchant_contact_numbers ? merchantInfo?.merchant_contact_numbers[0].mobile_number ? '+' + merchantInfo?.merchant_details[0]?.country?.phone_code + ' ' + merchantInfo?.merchant_contact_numbers[0].mobile_number: '' : '',
          "country":  merchantInfo?.merchant_details ?  merchantInfo?.merchant_details[0]?.country ?  merchantInfo?.merchant_details[0]?.country?.name : '' : '',
          "Industry": merchantInfo?.industry?.name,
          "website": merchantInfo?.website_url,
          "UseQuotes": merchantInfo?.merchant_details ? arrQuoteSize[merchantInfo?.merchant_details[0]?.quotes_per_month] : '',
          "Manageleads": merchantInfo?.merchant_details ? arrLeadSize[merchantInfo?.merchant_details[0]?.contacts_per_month] : '',
          "Teamsize": merchantInfo?.merchant_details ? arrTeamSize[merchantInfo?.merchant_details[0]?.team_size] : '',
          "timezone": merchantInfo?.merchant_details[0]?.timezone?.timezone,
          "company": merchantInfo.business_name,
          "trialStart": moment(new Date(merchantInfo?.created_at)).format(),
          "trialEnd": moment(new Date(merchantInfo?.trial_end_date)).format(),
          "PlanName": merchantInfo?.plan_price?.plan?.name,
          "Language": merchantUserInfo?.languageId,
          "FirstLoginAt": moment().format(),
          // "InvitedUsers": 1,
          // "InvitedUsers": postData?.merchant_invite_users?.length
          // "Stripe": {
          //   "Customer-ID": "xyz"
          // }
        },       
      });
      
      return true;
    });
  }
  /**
   * Goal Update
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  inviteUser(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      const include = [
        // { model: MerchantUser, include: { model: MerchantRole, as: 'merchant_roles_cd'} },
        { model: MerchantDetails, include: [TimeZone, Country] },
        { model: MerchantContact },
        { model: Industry },        
        { model: PlanPrice, include: Plan }
      ];
      const merchantInfo = await Merchant.findOne({where: {id: this.request.merchantId}, include : include});

      this.request.body.merchant_invite_users.forEach(async (value) => {
        const stringToEncrypt = value.email + '#' + this.request.merchantId + "#" + new Date().getTime();
        const encrypt = this.encrypt(stringToEncrypt);
        const merchantSuperadminUserRelationData = await MerchantUserRelation.findOne({include: MerchantUser, where: {merchantId: (this.request.merchantId ? this.request.merchantId : value.merchantId), superadmin: 1}});       
        
        await MerchantInviteUsers.create({
          merchantId: this.request.merchantId ? this.request.merchantId : value.merchantId,
          email: value.email,
          roleId: value.roleId,
          verificationToken: encrypt,
          fname: value.fname,
          lname: value.lname,
          user_language: merchantSuperadminUserRelationData?.merchant_user?.languageId == '2' ? 'es' : 'en'
        });

        const emailData = {};
        emailData.template = merchantSuperadminUserRelationData?.merchant_user?.languageId == '2' ? "2.1 - Invitación a Unirte al Espacio de Trabajo de {{person.company}} " : "2.1 - Invitation to Join {{person.company}} Workspace";
        emailData.to = value.email;
        emailData.templateProperties = {};
        emailData.templateProperties.person = {};
        emailData.templateProperties.person.company = this.request.body.business_name;
        emailData.templateProperties.person.firstName = value.fname + ' ' + value.lname;
        emailData.templateProperties.person.email = value.email;
        emailData.templateProperties.loginURL = AppConstant.FRONTURL + "auth/create-password?u=" + encrypt;
        this.sendEmail(emailData);

        const merchantRoles = await MerchantRole.findOne({where: {id: value.roleId}});

        this.addPeopleToEncharge({
          "name": this.request.body.fname + ' ' + this.request.body.lname,
          "person": {
            "email": value.email,                    
          },
          "user": {
            "email": value.email,
            "Role": merchantRoles?.name,
            "company": merchantInfo.business_name,
            "Language": merchantSuperadminUserRelationData?.merchant_user?.languageId,
            "tags": "Osmos20",
            "userId": 'Invite-' + (this.request.merchantId ? this.request.merchantId : value.merchantId) + '-' + value.email,
            "firstName":  value.fname,
            "lastName": value.lname,                    
            "loginURL": AppConstant.FRONTURL + "auth/create-password?u=" + encrypt,
            "Industry": merchantInfo?.industry?.name,
            "PlanName": merchantInfo?.plan_price?.plan?.name,
            "Active": 'false',
          },       
        });
        
      });
      return true;
    });
  }
  /**
   * Goal Update
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  // sendInvitationToUser(req, res) {
  //   return new Promise(async (resolve, reject) => {
  //     this.request = req;
  //     this.response = res;
  //     let stringToEncrypt = this.request.body.email + '#' + this.request.merchantId + "#" + new Date().getTime();
  //     if (!this.request.merchantId) {
  //       stringToEncrypt = this.request.body.email + '#' + (Math.random() * 1000) + "#" + new Date().getTime();
  //     }
  //     const encrypt = this.encrypt(stringToEncrypt);
  //     await MerchantInviteUsers.create({ verificationToken: encrypt, merchantId: this.request.merchantId, email: this.request.body.email, roleId: this.request.body.roleId });
  //     // const emailData = {};
  //     // emailData.name = "1 - Activate Osmos account";
  //     // emailData.user = {};
  //     // emailData.user.email = this.request.body.email;
  //     // emailData.properties = {};
  //     // emailData.properties.loginURL = AppConstant.FRONTURL + "auth/create-password?u=" + encrypt;
  //     // emailData.properties.person = {};
  //     // emailData.properties.person.email = this.request.body.email;
  //     // emailData.properties.person.firstName = this.request.body.fname ? this.request.body.fname : '' + ' ' + this.request.body.lname ? this.request.body.lname : '';
  //     // this.sendEmail(emailData);
  //     const emailData = {};
  //     emailData.template = "A - Workspace invitation";
  //     emailData.to = this.request.body.email;
  //     emailData.templateProperties = {};
  //     emailData.templateProperties.person = {};
  //     emailData.templateProperties.person.email = this.request.body.email;
  //     emailData.templateProperties.person.company = this.request.body.email;
  //     emailData.templateProperties.person.firstName = this.request.body.fname ? this.request.body.fname : '' + ' ' + this.request.body.lname ? this.request.body.lname : '';
  //     emailData.templateProperties.loginURL = AppConstant.FRONTURL + "auth/create-password?u=" + encrypt;
  //     this.sendEmail(emailData);


  //     const merchantRoles = await MerchantRole.findOne({where: {id: value.roleId}});

  //       const merchantSuperadminUserRelationData = await MerchantUserRelation.findOne({include: MerchantUser, where: {merchantId: (this.request.merchantId ? this.request.merchantId : value.merchantId), superadmin: 1}});        
  //       this.addPeopleToEncharge({
  //         "name": this.request.body.fname + ' ' + this.request.body.lname,
  //         "person": {
  //           "email": value.email,                    
  //         },
  //         "user": {
  //           "email": value.email,
  //           "Role": merchantRoles?.name,
  //           "Language": merchantSuperadminUserRelationData?.merchant_user?.languageId,
  //           "tags": "Osmos20",
  //           "userId": 'Invite-' + (this.request.merchantId ? this.request.merchantId : value.merchantId) + '-' + value.email,
  //           "firstName":  value.fname,
  //           "lastName": value.lname,                    
  //           "loginURL": AppConstant.FRONTURL + "auth/create-password?u=" + encrypt,
  //           "Industry": merchantInfo?.industry?.name,
  //           "company": merchantInfo.business_name,
  //           "Active": 'false',
  //         },       
  //       });

  //     ResponseModule.respSuccess(req, res, this.request.body.email);
  //   });
  // }
  /**
   * MerchantAddressFormate Update
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  updateMerchantAddressFormate(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.requestType = 'return';
      MerchantDetails.update(this.request.body, { where: { merchantId: this.request.merchantId } }).then(async (data) => {
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, null, data);
      }).catch((err) => {
        this.returnData(req, res, resolve, reject, err, []);
      });
    });
  }

  /**
   * Goal Update
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */

  sendInvitationToUser(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      let stringToEncrypt = this.request.body.email + '#' + this.request.merchantId + "#" + new Date().getTime();
      if (!this.request.merchantId) {
        stringToEncrypt = this.request.body.email + '#' + (Math.random() * 1000) + "#" + new Date().getTime();
      }
      const encrypt = this.encrypt(stringToEncrypt);
      await MerchantInviteUsers.create({ verificationToken: encrypt, merchantId: this.request.merchantId, email: this.request.body.email, roleId: this.request.body.roleId });
      // const emailData = {};
      // emailData.name = "1 - Activate Osmos account";
      // emailData.user = {};
      // emailData.user.email = this.request.body.email;
      // emailData.properties = {};
      // emailData.properties.loginURL = AppConstant.FRONTURL + "auth/create-password?u=" + encrypt;
      // emailData.properties.person = {};
      // emailData.properties.person.email = this.request.body.email;
      // emailData.properties.person.firstName = this.request.body.fname ? this.request.body.fname : '' + ' ' + this.request.body.lname ? this.request.body.lname : '';
      // this.sendEmail(emailData);

      const merchantSuperadminUserRelationData = await MerchantUserRelation.findOne({include: MerchantUser, where: {merchantId: this.request.merchantId, superadmin: 1}}); 

      const emailData = {};
      // emailData.template = merchantSuperadminUserRelationData?.merchant_user?.languageId == "2" ? "1 - Activar Cuenta Osmos" : "1 - Activate Osmos account";
      emailData.template = merchantSuperadminUserRelationData?.merchant_user?.languageId == "2" ? "2.1 - Invitación a Unirte al Espacio de Trabajo de {{person.company}} " : "2.1 - Invitation to Join {{person.company}} Workspace";
      emailData.to = this.request.body.email;
      emailData.templateProperties = {};
      emailData.templateProperties.person = {};
      emailData.templateProperties.person.email = this.request.body.email;
      emailData.templateProperties.person.firstName = this.request.body.fname ? this.request.body.fname : '' + ' ' + this.request.body.lname ? this.request.body.lname : '';
      emailData.templateProperties.loginURL = AppConstant.FRONTURL + "auth/create-password?u=" + encrypt;
      this.sendEmail(emailData);

      const merchantRoles = await MerchantRole.findOne({where: {id: this.request.body.roleId}});

      const include = [
        // { model: MerchantUser, include: { model: MerchantRole, as: 'merchant_roles_cd'} },
        { model: MerchantDetails, include: [TimeZone, Country] },
        { model: MerchantContact },
        { model: Industry },        
        { model: PlanPrice, include: Plan }
      ];
      const merchantInfo = await Merchant.findOne({where: {id: this.request.merchantId}, include : include});
             
      this.addPeopleToEncharge({
        "name": this.request.body.fname + ' ' + this.request.body.lname,
        "person": {
          "email": this.request.body.email,                    
        },
        "user": {
          "email": this.request.body.email,
          "Role": merchantRoles?.name,
          "Language": merchantSuperadminUserRelationData?.merchant_user?.languageId,
          "tags": "Osmos20",
          "userId": 'Invite-' + this.request.merchantId + '-' + this.request.body.email,
          "firstName":  this.request.body.fname ? this.request.body.fname : '',
          "lastName": this.request.body.lname ? this.request.body.lname : '',
          "loginURL": AppConstant.FRONTURL + "auth/create-password?u=" + encrypt,
          "Industry": merchantInfo?.industry?.name,
          "company": merchantInfo.business_name,
          "Active": 'false',
        },       
      });

      ResponseModule.respSuccess(req, res, this.request.body.email);
    });
  }

  /**
   * Merchant Data Create
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */

  addMerchantCurrencyConversion(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.requestType = 'return';
      this.request.body.merchantId = this.request.merchantId;
      MerchantCurrency.create(this.request.body).then(async (data) => {
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, null, data);
      }).catch((err) => {
        this.returnData(req, res, resolve, reject, err, []);
      });
    });
  }

  /**
   * Merchant Data Create
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */

  removeMerchantCurrencyConversion(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.requestType = 'return';
      MerchantCurrency.destroy({ where: { merchantId: this.request.merchantId, id: this.request.params.id } }).then(async (data) => {
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, null, data);
      }).catch((err) => {
        this.returnData(req, res, resolve, reject, err, []);
      });
    });
  }

  /**
  * Merchant Data Create
  * @param  {object} req
  * @param  {object} res
  * @return  {object} Promise
  */

  addMerchantCurrency(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.requestType = 'return';
      this.request.body.merchantId = this.request.merchantId;
      MerchantDefaultCurrency.create(this.request.body).then(async (data) => {
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, null, data);
      }).catch((err) => {
        this.returnData(req, res, resolve, reject, err, []);
      });
    });
  }

  /**
   * Merchant Data Create
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */

  removeMerchantCurrency(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.requestType = 'return';
      MerchantDefaultCurrency.destroy({ where: { merchantId: this.request.merchantId, id: this.request.params.id } }).then(async (data) => {
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, null, data);
      }).catch((err) => {
        this.returnData(req, res, resolve, reject, err, []);
      });
    });
  }

  /**
   * Merchant Data Create
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */

  changeStartingDay(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.requestType = 'return';
      MerchantDetails.update(this.request.body, { where: { merchantId: this.request.merchantId } }).then(async (data) => {
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, null, data);
      }).catch((err) => {
        this.returnData(req, res, resolve, reject, err, []);
      });
    });
  }

  /**
   * Merchant Data Create
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */

  async changeStartingDay(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.requestType = 'return';
      await MerchantDetails.update(this.request.body, { where: { merchantId: this.request.merchantId } }).then(async (data) => {
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, null, data);
      }).catch((err) => {
        this.returnData(req, res, resolve, reject, err, []);
      });
    });
  }

  /**
   * Goal Update
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */

  update(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.requestType = 'return';
      this.request.body.id = this.request.headers.merchantid;
      super.update(this.request, this.response)
        .then(async (data) => {
          if (this.request.body.merchantDetails != undefined) {
            MerchantDetails.update(this.request.body.merchantDetails, { where: { merchantId: this.request.mer } });
          }
          delete this.request.requestType;
          this.returnData(req, res, resolve, reject, null, data);
        }).catch((err) => {
          this.returnData(req, res, resolve, reject, err, []);
        });
    });
  }

  /**
   * Goal Update
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */

  updateMerchantProfile(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.requestType = 'return';
      super.update(this.request, this.response)
        .then(async (data) => {
          await this.updateMemberExtraDetails();
          delete this.request.requestType;
          this.returnData(req, res, resolve, reject, null, data);
        }).catch((err) => {
          this.returnData(req, res, resolve, reject, err, []);
        });
    });
  }

  async updateMemberExtraDetails() {
    let merchantId = this.request.merchantId;
    if (this.request.body.merchant_details != undefined) {
      await MerchantDetails.update(this.request.body.merchant_details, { where: { 'merchantId': merchantId } });
    }
    await MerchantSocialLink.destroy({ where: { merchantId: merchantId } });
    if (this.request.body.merchant_social_links != undefined) {
      let merchant_social_links = this.request.body.merchant_social_links;
      merchant_social_links.forEach(element => {
        element.merchantId = merchantId;
        delete element.id
      });
      await MerchantSocialLink.bulkCreate(merchant_social_links, { returning: true });
    }
    await MerchantMailingAddress.destroy({ where: { merchantId: merchantId } });
    if (this.request.body.merchant_mailing_addresses != undefined) {
      let merchant_mailing_addresses = this.request.body.merchant_mailing_addresses;
      merchant_mailing_addresses.forEach(element => {
        element.merchantId = merchantId;
        delete element.id
      });
      await MerchantMailingAddress.bulkCreate(merchant_mailing_addresses, { returning: true });
    }
    await MerchantContact.destroy({ where: { merchantId: merchantId } });
    if (this.request.body.merchant_contact_numbers != undefined) {
      let merchant_contact_numbers = this.request.body.merchant_contact_numbers;
      merchant_contact_numbers.forEach(element => {
        element.merchantId = merchantId;
        delete element.id
      });
      await MerchantContact.bulkCreate(merchant_contact_numbers, { returning: true });
    }
    await MerchantDomainSettings.destroy({ where: { merchantId: merchantId } });
    if (this.request.body.merchant_domain_settings != undefined) {
      let merchant_domain_settings = this.request.body.merchant_domain_settings;
      merchant_domain_settings.forEach(async element => {
        element.merchantId = merchantId;
        delete element.id;
      });
      await MerchantDomainSettings.bulkCreate(merchant_domain_settings, { returning: true });
    }
    await MerchantDNS.destroy({ where: { merchantId: merchantId } });
    if (this.request.body.merchant_dns_settings != undefined) {
      let merchant_dns_settings = this.request.body.merchant_dns_settings;
      merchant_dns_settings.forEach(async element => {
        element.merchantId = merchantId;
        delete element.id;
      });
      await MerchantDNS.bulkCreate(merchant_dns_settings, { returning: true });
    }
    return true;
  }

  /**
   * Merchant Data
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  merchantinfo(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      // Merchant.belongsToMany(MerchantUser, { through: MerchantUserRelation });
      // MerchantUser.belongsToMany(MerchantRole, { through: MerchantUserRelation });
      Country.hasMany(State);
      if (req.body.info == 'system_value') {
        req.body.include = [
          // { model: MerchantUser, include: MerchantRole },
          { model: MerchantDetails, attributes: ['summary'], include: [TimeZone, Country] },
          { model: MerchantContact },
          { model: MerchantDomainSettings },
          // { model: Industry },
          // { model: MerchantSocialLink },
          { model: MerchantClauses },
          { model: MerchantDocuments },
          { model: MerchantCurrency },
          { model: MerchantCustomCosts },
          { model: MerchantMailingAddress },
          { model: MerchantBillingAddress, include: [Country] },

          // { model: MerchantDNS },
          { model: MerchantDefaultCurrency, include: Currency },
          // { model: MerchantInviteUsers, include: MerchantRole },
          // { model: PlanPrice, include: Plan }
        ];
      } else {
        req.body.include = [
          // { model: MerchantUser, include: { model: MerchantRole, as: 'merchant_roles_cd'} },
          { model: MerchantDetails, include: [TimeZone, Country] },
          { model: MerchantContact },
          { model: MerchantDomainSettings },
          // { model: Industry },
          { model: MerchantSocialLink },
          { model: MerchantClauses },
          { model: MerchantDocuments },
          { model: MerchantCurrency },
          { model: MerchantCustomCosts },
          { model: MerchantMailingAddress },
          { model: MerchantBillingAddress, include: [Country] },
          // { model: MerchantDNS },
          // { model: MerchantDefaultCurrency, include: Currency },
          { model: MerchantInviteUsers, include: { model: MerchantRole } },
          // { model: PlanPrice, include: Plan }
        ];
      }

      req.body.nest = true;
      req.body.raw = false;
      req.requestType = 'return';
      super.view(req, this.response).then(async (results) => {
        delete req.requestType;
        this.returnData(req, res, resolve, reject, null, results);
      }).catch((err) => {
        delete req.requestType;
        this.returnData(req, res, resolve, reject, err, []);
      });
    });
  }
  /**
   * Merchant Data
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */

  view(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      Merchant.belongsToMany(MerchantUser, { through: MerchantUserRelation });
      MerchantUser.belongsToMany(MerchantRole, { through: MerchantUserRelation });
      Country.hasMany(Cities);
      this.request.body.include = [
        { model: MerchantUser, include: MerchantRole },
        { model: MerchantDetails, include: [TimeZone, Country] },
        { model: MerchantContact },
        { model: MerchantDomainSettings },
        { model: Industry },
        { model: MerchantSocialLink },
        { model: MerchantClauses },
        { model: MerchantDocuments },
        { model: MerchantCurrency },
        { model: MerchantCustomCosts },
        { model: MerchantMailingAddress },
        { model: MerchantDNS },
        { model: MerchantDefaultCurrency, include: Currency },
        { model: MerchantInviteUsers, include: MerchantRole },
        { model: PlanPrice, include: Plan }
      ];

      this.request.body.nest = true;
      this.request.body.raw = false;
      this.request.requestType = 'return';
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
   * Merchant Data
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */

  users(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;

      this.request.body.include = [
        { model: MerchantUser, include: [{ model: MerchantRole, as: 'merUserRole' }] },
      ];
      this.request.body.nest = true;
      this.request.body.raw = false;
      this.request.requestType = 'return';

      super.view(this.request, this.response).then(async (results) => {
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, null, results);
      }).catch((err) => {
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, err, []);
      });
    });
  }

  getTimeZone() {
    let date = new Date();
    let TimeZone = moment(date).tz("America/Los_Angeles").format();
  }

  

  startCronJob(data, recurring) {
    
    if (recurring && recurring.invoice_type === 'recurring_invoice') {
      const startDate = new Date(recurring.date);
      const currentDate = new Date(recurring.current_date);
      let sendNumber = recurring.send_number; // Total invoices to send
      const frequency = recurring.frequency.toLowerCase();
  
      // Function to check if two dates are the same (ignoring time)
      const isSameDay = (date1, date2) => {
          return (
              date1.getFullYear() === date2.getFullYear() &&
              date1.getMonth() === date2.getMonth() &&
              date1.getDate() === date2.getDate()
          );
      };
  
      // Send the first invoice if start date is today
      if (isSameDay(startDate, currentDate)) {
          console.log('Sending first invoice immediately...');
          if (Array.isArray(data?.to) && data?.to?.length) {
            for (const email of data.to) {
                let emailData = { ...data, to: email }; 
                this.sendEmail(emailData);
              }
        }else{
          this.sendEmail(data);
    
        }
          
          sendNumber--; // Decrement the send count
      }
  
      // Function to add days to a date
      const addDays = (date, days) => {
          const result = new Date(date);
          result.setDate(result.getDate() + days);
          return result;
      };
  
      // Function to get the next invoice date based on the frequency
      const getNextInvoiceDate = (date, frequency) => {
          const nextInvoiceDate = new Date(date);
          
          switch (frequency) {
              case 'weekly':
                  nextInvoiceDate.setDate(nextInvoiceDate.getDate() + 7); // 1 week
                  break;
              case 'bi-weekly':
                  nextInvoiceDate.setDate(nextInvoiceDate.getDate() + 14); // 2 weeks
                  break;
              case 'monthly':
                  nextInvoiceDate.setMonth(nextInvoiceDate.getMonth() + 1); // 1 month
                  break;
              case 'quarterly':
                  nextInvoiceDate.setMonth(nextInvoiceDate.getMonth() + 3); // 3 months
                  break;
              case 'yearly':
                  nextInvoiceDate.setFullYear(nextInvoiceDate.getFullYear() + 1); // 1 year
                  break;
              default:
                  throw new Error(`Unsupported frequency: ${frequency}`);
          }
  
          return nextInvoiceDate;
      };
  
      // Calculate total days based on frequency
      let totalDays;
      switch (frequency) {
          case 'weekly':
              totalDays = 7 * sendNumber; // Total days for weekly recurrence
              break;
          case 'bi-weekly':
              totalDays = 14 * sendNumber; // Total days for bi-weekly recurrence
              break;
          case 'monthly':
              totalDays = 30 * sendNumber; // Approximate total days for monthly recurrence
              break;
          case 'quarterly':
              totalDays = 90 * sendNumber; // Total days for quarterly recurrence
              break;
          case 'yearly':
              totalDays = 365 * sendNumber; // Total days for yearly recurrence
              break;
          default:
              throw new Error(`Unsupported frequency: ${frequency}`);
      }
  
      let currentScheduleDate = getNextInvoiceDate(currentDate, frequency); // Start from the next invoice date after the first one
      console.log(`${currentScheduleDate.toISOString()} scheduled date for invoice 1`);
  
      for (let i = 0; i < sendNumber; i++) {
          // Schedule remaining invoices on each interval
          if (i > 0) {
              currentScheduleDate = getNextInvoiceDate(currentScheduleDate, frequency);
              console.log(`${currentScheduleDate.toISOString()} scheduled date for invoice ${i + 1}`);
          }
  
          // Ensure the scheduled date is within the period and not beyond the expected range
          if (currentScheduleDate <= addDays(startDate, totalDays)) {
              const cronExpression = `0 0 ${currentScheduleDate.getDate()} ${currentScheduleDate.getMonth() + 1} *`;
              console.log(`Generated cron expression: ${cronExpression}`);
              const job = cron.schedule(cronExpression, () => {
                  console.log(`Sending recurring invoice (${i + 1}/${sendNumber})...`);
                  if (Array.isArray(data?.to) && data?.to?.length) {
                    for (const email of data.to) {
                        let emailData = { ...data, to: email }; 
                        this.sendEmail(emailData);
                      }
                }else{
                  this.sendEmail(data);
            
                }
              });
  
              this.cronJobs.push(job);
              console.log(`Recurring invoice job (${i + 1}/${sendNumber}) scheduled.`);
          }
      }
  }
  
  
    else if (recurring && recurring.invoice_type === 'single') {
        const invoiceDate = new Date(recurring.date);

        if (isSameDay(invoiceDate, currentDate)) {
            console.log('Sending single invoice immediately...');
            this.sendEmail(data);
            
            const nextOccurrence = new Date(currentDate.getTime() + 60 * 60 * 1000); // Next hour
            const cronExpression = `${nextOccurrence.getMinutes()} ${nextOccurrence.getHours()} ${nextOccurrence.getDate()} ${nextOccurrence.getMonth() + 1} *`;
            console.log(`Next occurrence scheduled with cron expression: ${cronExpression}`);

            const job = cron.schedule(cronExpression, () => {
              console.log(`Cron job triggered at: ${new Date().toISOString()}`);
              this.sendEmail(data);
              
              count++;
              console.log(`Sent recurring invoice (${count}/${sendNumber})...`);
              
              // if (count === sendNumber) {
              //     console.log(`All recurring invoices sent (${sendNumber} times). Stopping cron job.`);
              //     job.stop();
              // }
          });
            this.cronJobs.push(job);
        } else {
            const cronExpression = `${invoiceDate.getMinutes()} ${invoiceDate.getHours()} ${invoiceDate.getDate()} ${invoiceDate.getMonth() + 1} *`;
            console.log(`Single invoice job scheduled with cron expression: ${cronExpression}`);
            const job = cron.schedule(cronExpression, () => {
              console.log(`Cron job triggered at: ${new Date().toISOString()}`);
              this.sendEmail(data);
              
              count++;
              console.log(`Sent recurring invoice (${count}/${sendNumber})...`);
              
              // if (count === sendNumber) {
              //     console.log(`All recurring invoices sent (${sendNumber} times). Stopping cron job.`);
              //     job.stop();
              // }
          });
            this.cronJobs.push(job);
        }
    } else {
     
      if (Array.isArray(data?.to) && data?.to?.length) {
        for (const email of data.to) {
            let emailData = { ...data, to: email }; 
            this.sendEmail(emailData);
        }
    } else {
        this.sendEmail(data);
    }
    
    }
}




  /**
 * Merchant Data
 * @param  {object} req
 * @param  {object} res
 * @return  {object} Promise
 */

  merchantProfile(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);      
      console.log('--------------------------- STRIPE_SECRET_KEY -------------------------------------')
      console.log(process.env.STRIPE_SECRET_KEY);
      console.log(req?.body,"<<<<<<req?.bodyreq?.bodyreq?.bodyreq?.bodyreq?.bodyreq?.body")

      if(req?.body?.contactData){
        const merchantSocialLinks = req?.body?.businessData?.merchant_social_links;
         let websiteUrl=''
        if (merchantSocialLinks && Array.isArray(merchantSocialLinks)) {
            const websiteLink = merchantSocialLinks.find(link => link.name === 'website');
        
            if (websiteLink) {
               websiteUrl = websiteLink.url;
            } else {
              websiteUrl=''
            }
        } else {
          websiteUrl=''
        }
        const emailData = {};
        emailData.template = req?.body?.lang=='en' ?"Quote Notification (English)":req?.body?.lang=='es'?'Quote Notification (Spanish)':'Quote Notification (French)';
        emailData.to = req?.body?.to; 
        emailData.replyTo = req?.body?.replyTo;  
        emailData.templateProperties = {};
        emailData.templateProperties.person = {};
        emailData.templateProperties.person.firstName = `${req?.body?.contactData?.firstname ||''} ${req?.body?.contactData?.lasttname ||''}`;
        emailData.templateProperties.person.Company =req?.body?.businessData?.business_name;
        emailData.templateProperties.person.name =`${req?.body?.contactData?.merchantUser?.fname ||''} ${req?.body?.contactData?.merchantUser?.lname ||''}`;
        emailData.templateProperties.person.merchant_name =req?.body?.businessData?.business_name;
        emailData.templateProperties.person.address =req?.body?.businessData?.merchant_mailing_addresses[0]?.formattedAddress;
        emailData.templateProperties.person.phone = req?.body?.phone_number[0] || '';
        emailData.templateProperties.person.email=req?.body?.businessData?.merchant_details[0]?.business_email?req?.body?.businessData?.merchant_details[0]?.business_email:'';
        emailData.templateProperties.person.website =websiteUrl;
        emailData.templateProperties.quote_id =req?.body?.href;
        emailData.templateProperties.osmos_url =req?.body?.url;
        emailData.templateProperties.image_url =req?.body?.image_url;
        emailData.templateProperties.currency =req?.body?.currency;
        emailData.templateProperties.person.Coupon=req?.body?.agent,
        emailData.templateProperties.payment =req?.body?.payment;
        emailData.templateProperties.quoteId =req?.body?.quote_id;
        emailData.templateProperties.currency_code =req?.body?.currencyCode;
        emailData.templateProperties.person.title =req?.body?.title;
        emailData.templateProperties.person.title_new =req?.body?.title_new;
        this.startCronJob(emailData,req.body?.quotes_recurring_invoices)
  
      
      ResponseModule.respSuccess(req, res, 1);
      }else{
      if (req?.body?.leave_workspace) {

        const merchantUserRelationRecord = await MerchantUserRelation.findOne({ where: { merchantId: req.merchantId, merchantUserId: req.payload.id } });

        if(merchantUserRelationRecord?.superadmin) {
          const merchantUserRelationRecord = await MerchantUserRelation.findOne({ where: { merchantId: req.merchantId, merchantUserId: req.payload.id } });
          const merchantUserRelationNewRecord = await MerchantUserRelation.findOne({ include: MerchantUser, where: { merchantId: req.merchantId, merchantUserId: req.body.newSuperAdminId } });
          if(merchantUserRelationRecord && merchantUserRelationNewRecord) {
            if(merchantUserRelationRecord.stripeSubscriptionId) {
              await stripe.subscriptions.update(merchantUserRelationRecord.stripeSubscriptionId, { cancel_at_period_end: true });
            }
            await MerchantUserRelation.destroy({ where: { merchantId: req.merchantId, merchantUserId: req.payload.id } });
            const merchantData = await Merchant.findOne({where: { id: req.merchantId}});
            await MerchantUserRelation.update({superadmin: 1,rold_id: null},{ where: { merchantId: req.merchantId, merchantUserId: req.body.newSuperAdminId }});
            if(merchantData.stripeCustomerId && merchantData.stripeCustomerId != null) {
              await stripe.customers.update(
                merchantData.stripeCustomerId.toString(),
                { email: merchantUserRelationNewRecord?.merchant_user?.email}
              );
            }
            this.addPeopleToEncharge({
              "user": {
                "userId": req.merchantId + '-' + req.payload.id,
                "Role": '',
              },
            });
            
            this.addPeopleToEncharge({
              "user": {
                "userId": req.merchantId + '-' + req.body.newSuperAdminId,
                "Role": 'Superadmin',
              },
            });
          }
        } else {
          const merchantUserRelationRecord = await MerchantUserRelation.findOne({ where: { merchantId: req.merchantId, merchantUserId: req.payload.id } });
          if(merchantUserRelationRecord) {
            if(merchantUserRelationRecord.stripeSubscriptionId) {
              await stripe.subscriptions.update(merchantUserRelationRecord.stripeSubscriptionId, { cancel_at_period_end: true });
            }
            await MerchantUserRelation.destroy({ where: { merchantId: req.merchantId, merchantUserId: req.payload.id } });
          }
        }
        ResponseModule.respSuccess(req, res, 1);
      } else if (req?.body?.close_question_data) {

        Merchant.update({ close_question_data: req?.body?.close_question_data }, { where: { id: this.request.merchantId } }).then(async (results) => {
          ResponseModule.respSuccess(req, res, 1);
        }).catch((err) => {
          ResponseModule.respError(req, res, err.message);
        });
      } else if (req?.body?.close_contact_osmos) {
      
        const arrTeamSize = ['','Just me', '1 - 10','11 - 50','51 - 200', '200+'];
        const arrQuoteSize = ['I don\'t send quotes','1 - 50', '51 - 100','101 - 200','200+'];
        const arrLeadSize = ['I don\'t create leads','1 - 50', '51 - 100','101 - 200','200+'];      
        const include = [
          // { model: MerchantUser, include: { model: MerchantRole, as: 'merchant_roles_cd'} },
          { model: MerchantDetails, include: [TimeZone, Country] },
          { model: MerchantContact },        
          { model: Industry },        
          { model: PlanPrice, include: Plan }
        ];
        const merchantInfo = await Merchant.findOne({where: {id: this.request.merchantId}, include : include});
        const merchantUserInfo = await MerchantUser.findOne({where: {id: req.payload.id}});           
        const emailData = {};
        emailData.template = "Churning Workspace";
        emailData.to = 'rod@osmoscloud.com';  
        emailData.templateProperties = {};
        emailData.templateProperties.person = {};
        emailData.templateProperties.person.Businessname = merchantInfo.business_name;
        emailData.templateProperties.person.Firstname = merchantUserInfo.fname + ' ' + merchantUserInfo.lname;
        emailData.templateProperties.person.Contactemail = merchantUserInfo.email;
        emailData.templateProperties.person.Industry = merchantInfo?.industry?.name;
        emailData.templateProperties.person.Teamsize = merchantInfo?.merchant_details ? arrTeamSize[merchantInfo?.merchant_details[0]?.team_size] : '';
        emailData.templateProperties.person.Quotesentpermonth = merchantInfo?.merchant_details ? arrQuoteSize[merchantInfo?.merchant_details[0]?.quotes_per_month] : '';
        emailData.templateProperties.person.Leadscreatedpermonth = merchantInfo?.merchant_details ? arrLeadSize[merchantInfo?.merchant_details[0]?.contacts_per_month] : '';
        emailData.templateProperties.person.Businessphonenumber = merchantInfo?.merchant_contact_numbers ? merchantInfo?.merchant_contact_numbers[0].mobile_number ? '+' + merchantInfo?.merchant_details[0]?.country?.phone_code + ' ' + merchantInfo?.merchant_contact_numbers[0].mobile_number: '' : '';
        emailData.templateProperties.person.Country = merchantInfo?.merchant_details ?  merchantInfo?.merchant_details[0]?.country ?  merchantInfo?.merchant_details[0]?.country?.name : '' : '';
        emailData.templateProperties.person.Signupreason =req?.body?.questionInfo.question1 || '';
        emailData.templateProperties.person.CancelReason =req?.body?.questionInfo.question2 || '';
        emailData.templateProperties.person.NPS =req?.body?.questionInfo.question3 || '';
        emailData.templateProperties.person.ContactRequest=req?.body?.questionInfo.question4 || '';
         this.sendEmail(emailData);
        await Merchant.update({ close_contact_osmos: req?.body?.close_contact_osmos }, { where: { id: this.request.merchantId } });
        if (req?.body?.close_contact_osmos == 2) {
          const merchantUserRelationData = await MerchantUserRelation.findAll({ where: { merchantId: this.request.merchantId } });          
          if (merchantUserRelationData) {
            for (let i = 0; i < merchantUserRelationData.length; i++) {
              if(merchantUserRelationData[i].stripeSubscriptionId) {
                try {
                  await stripe.subscriptions.update(merchantUserRelationData[i].stripeSubscriptionId, { cancel_at_period_end: true }); 
                } catch (err) {
                  console.log(err);
                }
              }
              await MerchantUserRelation.destroy({ where: { merchantUserId: merchantUserRelationData[i].merchantUserId, merchantId:  merchantUserRelationData[i].merchantId} });
            }
          }
          const merchantAddons = await MerchantAddon.findAll({ where: { merchantId: this.request.merchantId } });
          if(merchantAddons) {
            for (let i = 0; i < merchantAddons.length; i++) {
              if(merchantUserRelationData[i].stripeSubscriptionId) {
                try {
                  await stripe.subscriptions.update(merchantAddons[i].stripeSubscriptionId, { cancel_at_period_end: true });
                } catch (err) {
                  console.log(err);
                }
              }
              await MerchantAddon.destroy({ where: { id: merchantAddons[i].id } });
            }
          }
          await Merchant.destroy({ where: { id: this.request.merchantId } });

          this.addPeopleToEncharge({
            "user": {
              "userId": this.request.merchantId + '-' + req.payload.id,
              // "deletedAt": moment().format(),
              "closedAccount": true,
            },       
          });
        }
        ResponseModule.respSuccess(req, res, 1);
      } else {
        try {
          {
    
            // Merchant.belongsToMany(MerchantUser, { through: MerchantUserRelation });
            // MerchantUser.belongsToMany(MerchantRole);
            this.request.body.include = [
              { model: MerchantDetails },
              { model: MerchantContact, include: Country },
              { model: PlanPrice, paranoid: false, include: { model: Plan,  paranoid: false, include: [MerchantModule, Addon] } },
              // { model: Addon },
              // { model: MerchantUser, include: MerchantRole },
              { model: MerchantInviteUsers }
            ];
            this.request.body.nest = true;
            this.request.body.raw = false;
            this.request.params.id = this.request.merchantId;
            this.request.requestType = 'return';
            if (this.request.merchantId) {

              super.view(this.request, this.response).then(async (results) => {

                delete this.request.requestType;
                const merchantAddons = await MerchantAddon.findAll({ where: { merchantId: this.request.merchantId }, include: [{ model: Addon}] });
                const merchantUsers = await MerchantUserRelation.findAll({ where: { merchantId: this.request.merchantId } });
                // const merchantData = await Merchant.findOne({where: {'id': this.request.merchantId}});
                let totalBilling = results.plan_price ? results.plan_price.totalPrice : 0;
                if(merchantAddons) {
                  const addonPromise = merchantAddons.map(async (result) => {
                    totalBilling = totalBilling + (result.quantity * result.addon.price);
                    return result;
                  })
                  await Promise.all(addonPromise);
                }
                const resultData = results.toJSON();
                // console.log(resultData);
                resultData.users = merchantUsers?.length;
                resultData.addons = merchantAddons;
                if (!results.referralLink) {
                  const referralLink = referralCodeGenerator.alpha('uppercase', 12)
                  await Merchant.update({ referralLink: referralLink }, { where: { id: this.request.merchantId } })
                  resultData.referralLink = referralLink;
                }
                resultData.lastPayment = '0';
                resultData.creditNote = '0';
                resultData.appliedCouponCodes = [];
                resultData.appliedCouponCodeNames = [];
    
                resultData.without_coupon_users = 0;
                resultData.coupon_users = 0;
                resultData.without_coupon_users_price = resultData?.plan_price?.totalPrice;
                resultData.with_discout_price = resultData?.plan_price?.totalPrice;
                resultData.totalPlanPrice = 0;
                resultData.totalAddons = 0;
                resultData.discount = 0;
                resultData.totalUser = 0;
                resultData.discountedEmails = [];
                resultData.unDiscountedEmails = [];
    
                const merchantPlanEndDate = new Date(resultData.plan_end_date);
                const todaysDate = new Date();
                const merchantRemainingDays = Math.ceil((todaysDate.getTime() - merchantPlanEndDate.getTime()) / (1000 * 60 * 60 * 24));
    
    
                // const merchantCouponCode = await MerchantCouponCode.findOne({ where: { 'merchant_id': resultData.id }, order: [['created_at', 'desc']] });
                const merchantCouponCode = await this.findMerchantCouponById({ 'merchant_id': resultData.id }); 
                console.log('--------------------------- result -------------------------------------')
                console.log(results)
                if (results.stripeCustomerId) {
                  let stripeCurrentSubscription = await stripe.subscriptions.list({
                    customer: results.stripeCustomerId,
                    limit: 100,
                  });

                  console.log(stripeCurrentSubscription);

                  if (stripeCurrentSubscription) {
                    if (stripeCurrentSubscription.data.length <= 0) {
                      stripeCurrentSubscription = await stripe.subscriptions.list({
                        customer: results.stripeCustomerId,
                        limit: 100,
                        status: 'trialing'
                      });
                    }
    
                    if (stripeCurrentSubscription) {
                      for (let i = 0; i < stripeCurrentSubscription.data.length; i++) {
                        let invoice
                        try {
                          invoice = await stripe.invoices.retrieveUpcoming({
                            // customer: results.stripeCustomerId,
                            subscription: stripeCurrentSubscription.data[i].id
                          });                    
                        } catch(err) {
                          console.log(err);
                        }
                        
                        if (invoice && invoice?.total_discount_amounts && invoice?.total_discount_amounts[0]?.amount > 0 && stripeCurrentSubscription.data[i].cancel_at_period_end == false) {
                          let percent_off = stripeCurrentSubscription.data[i]?.discount?.coupon?.percent_off;
                          let amount_off = stripeCurrentSubscription.data[i]?.discount?.coupon?.amount_off;
                          const couponName = stripeCurrentSubscription.data[i].discount.coupon.name + " (" + (percent_off ? percent_off + '%' : '$' + (amount_off / 100)) + ' off)';
                          if (resultData.appliedCouponCodes.indexOf(couponName) <= -1) {
                            resultData.appliedCouponCodes.push(couponName);
                            resultData.appliedCouponCodeNames.push(stripeCurrentSubscription.data[i].discount.coupon.name);
                            if (percent_off) {
                              resultData.with_discout_price = resultData.with_discout_price - ((resultData?.plan_price?.totalPrice * percent_off) / 100);
                            }
                            if (amount_off) {
                              resultData.with_discout_price = resultData.with_discout_price - (amount_off / 100);
                            }
                            if (resultData.with_discout_price < 0) {
                              resultData.with_discout_price = 0;
                            }
                          }
                          //calculated total discount
                          if (percent_off) {
                            resultData.discount = resultData.discount + ((resultData?.plan_price?.totalPrice * percent_off) / 100);
                            resultData.discountedEmails.push(stripeCurrentSubscription.data[i]?.description?.split("-")[1]?.split("(")[0].trim());
                            //new added
                            resultData.unDiscountedEmails.push(stripeCurrentSubscription.data[i]?.description?.split("-")[1]?.split("(")[0].trim());
                          } else if (amount_off) {
                            resultData.discount = resultData.discount + (amount_off / 100);
                            resultData.discountedEmails.push(stripeCurrentSubscription.data[i]?.description?.split("-")[1]?.split("(")[0].trim());
                            //new added
                            resultData.unDiscountedEmails.push(stripeCurrentSubscription.data[i]?.description?.split("-")[1]?.split("(")[0].trim());
                          }
    
                          resultData.coupon_users = resultData.coupon_users + 1;
                          resultData.totalPlanPrice = resultData.totalPlanPrice + resultData?.plan_price?.totalPrice;
                        } else if (stripeCurrentSubscription.data[i].cancel_at_period_end == false) {
                          if (stripeCurrentSubscription.data[i].description && stripeCurrentSubscription.data[i]?.description.indexOf(' Addon') <= -1) {
                            resultData.without_coupon_users = resultData.without_coupon_users + 1;
                            resultData.totalPlanPrice = resultData.totalPlanPrice + (stripeCurrentSubscription.data[i]?.plan?.amount / 100);
                          } else {
                            resultData.totalAddons = resultData.totalAddons + (stripeCurrentSubscription.data[i]?.plan?.amount / 100);
                          }
                          //new added
                          if (stripeCurrentSubscription.data[i]?.description && stripeCurrentSubscription.data[i]?.description.indexOf(' Addon') <= -1) {
                            resultData.unDiscountedEmails.push(stripeCurrentSubscription.data[i]?.description?.split("-")[1]?.split("(")[0].trim());
                          }
                        }
                      }
                    }
                  } else {
                    resultData.without_coupon_users = resultData.users;
                  }
                  resultData.with_discout_price = resultData.without_coupon_users_price;
                  resultData.without_coupon_users = resultData.users;
                  resultData.with_discout_price = resultData.coupon_users = 0;
                  // resultData.discount = resultData.discount * resultData.coupon_users;
                  resultData.totalUser = resultData.without_coupon_users + resultData.coupon_users;
                  resultData.totalUser = resultData.users;
                  if (stripeCurrentSubscription && stripeCurrentSubscription.data.length > 0) {
                    resultData.renewalDate = stripeCurrentSubscription.data[0].current_period_end;
                  } else {
                    if(merchantRemainingDays <= 0) {
                      resultData.renewalDate = Math.floor((new Date(results.plan_end_date)).getTime() / 1000);
                    } else {
                      resultData.renewalDate = Math.floor((this.addMonths(results.plan_price?.duration, results.plan_end_date)).getTime() / 1000);
                    }                
                  }
                  console.log(' ------ last --------------------------------');
                  let stripeCustomerId = results.stripeCustomerId;
                  const lastInvoices = await stripe.invoices.list({
                    customer: stripeCustomerId,
                    limit: 1,
                  });
                  console.log(' ------ lastInvoices --------------------------------');
                  console.log(lastInvoices);

                  if (lastInvoices) {
                    let lastInvoiceData = lastInvoices.data;
                    if (lastInvoiceData.length > 0) {
                      resultData.lastPayment = (lastInvoiceData[0].amount_paid / 100);
                    } else {
                      resultData.lastPayment = 0;
                    }
                  }

                  const customerStripe = await stripe.customers.retrieve(stripeCustomerId);

                  resultData.creditNote = customerStripe ? -1 * (customerStripe.balance / 100) : '';
    
                  if (stripeCustomerId && !customerStripe.deleted) {

                    const cards = await this.getCustomerStripeCards(stripeCustomerId);
                    resultData.cards = cards;
                    resultData.default_source = customerStripe?.default_source;
                  }
                } else if (results.plan_end_date) {
                  if(merchantRemainingDays <= 0) {
                    resultData.renewalDate = Math.floor((new Date(results.plan_end_date)).getTime() / 1000);
                  } else {
                    resultData.renewalDate = Math.floor((this.addMonths(results.plan_price?.duration, results.plan_end_date)).getTime() / 1000);
                  }
                } else {
                  resultData.renewalDate = '';
                }
                if (!results.stripeCustomerId) {
                  if (resultData.coupon || merchantCouponCode) {
                    let couponRecord;
                    if(merchantCouponCode) {
                      couponRecord = await this.findCouponById({id: merchantCouponCode.coupon_id }, false);
                    } else {
                      couponRecord = await this.findCouponById({ coupon_code: resultData.coupon }, false);
                    }
                    
                    let percent_off;
                    let amount_off;
                    if (couponRecord?.discount_type == 1) {
                      percent_off = couponRecord?.discount;
                    } else {
                      amount_off = couponRecord?.discount;
                    }
                    let totalDiscontedUser = resultData.users;
                    if(couponRecord?.users) {
                      totalDiscontedUser = couponRecord?.users;
                      if(merchantUsers.length <= couponRecord?.users) {
                        totalDiscontedUser = merchantUsers.length;
                      }
                    }
                    
                    if (percent_off) {
                      resultData.discount = (resultData.discount + ((resultData?.plan_price?.totalPrice * percent_off)/100)) * totalDiscontedUser;
                    } else if (amount_off) {
                      resultData.discount = (resultData.discount + (amount_off)) * totalDiscontedUser;
                    }
                    const couponName = couponRecord?.coupon_code + " (" + (percent_off ? percent_off + '%' : '$' + (amount_off)) + ' off)';
                    resultData.appliedCouponCodes.push(couponName);
                    resultData.appliedCouponCodeNames.push(couponRecord?.coupon_code);
                  }
    
                  if (merchantAddons.length > 0) {
                    for (let i = 0; i < merchantAddons.length; i++) {
                      let AddonData = merchantAddons[i];
                      resultData.totalAddons = resultData.totalAddons + AddonData.addon.totalPrice;
                    }
                  }
    
                  resultData.without_coupon_users = resultData.users;
                  resultData.totalUser = resultData.without_coupon_users + resultData.coupon_users;
                  resultData.totalPlanPrice = (resultData.totalPlanPrice + (resultData?.plan_price?.totalPrice * resultData.users));
                }
    
                resultData.languages = await Language.findAll({});
                resultData.total_billing = resultData.totalAddons + resultData.totalPlanPrice - resultData.discount;
                resultData.total_billing = resultData.total_billing <= 0 ? 0 : resultData.total_billing.toFixed(2);
    
              
                resultData.userData = this.request.payload;
                if(resultData.pay_as_you_go_counter) {
                  resultData.pay_as_you_go_counter = JSON.parse(resultData.pay_as_you_go_counter);
                }
                
                delete this.request.requestType;
                this.returnData(req, res, resolve, reject, null, resultData);
              }).catch((err) => {
                console.log(err,'fffffff')
                delete this.request.requestType;
                this.returnData(req, res, resolve, reject, err, []);
              });
            } else {
              const resultData = {};
              resultData.userData = this.request.payload;
              ResponseModule.respSuccess(req, res, resultData);
            }
          }
        } catch (error) {
          console.log(error,"3333333333333333")
        }
      }
    }
    });
  }

  /** 
 * Merchant Roles List
 * @param  {object} req
 * @param  {object} res
 * @return  {object} Promise
 */

  merchantRoles(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      // const RoleList = await MerchantRole.findAll({ where: { merchant_id: this.request.body['merchant_id'] } });
      // console.log(RoleList);
      let temp = await MerchantRole.findAll({ where: { merchantId: this.request.merchantId } });
      if (temp.length <= 0) {
        temp = await MerchantRole.findAll({ where: { merchantId: 0 }, order: [['sort_order', 'desc']] });
      }
      
      ResponseModule.respSuccess(req, res, temp);
    });
  }

  /**
 * Merchant Profile Photo
 * @param  {object} req
 * @param  {object} res
 * @return  {object} Promise
 */

  uploadProfileImage(req, res) {
    return new Promise(async (resolve, reject) => {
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
      console.log(this.request.body,'egudfbvcuhdsbjhcbsjhbjhdsbjhbdshjxb chbs dzbhx')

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
* Merchant Document Upload
* @param  {object} req
* @param  {object} res
* @return  {object} Promise
*/
  uploadMerchantDocument(req, res) {
    return new Promise(async (resolve, reject) => {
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
            this.request.body['document'] = fileUploadResponse[0].filename;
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
            this.request.body['document'] = fileUploadResponse[0].filename;
          }
        }
      }
      this.request.body.merchantId = this.request.merchantId;
      MerchantDocuments.create(this.request.body, this.response).then(async (data) => {
        if (data != null && Object.keys(file).length !== 0) {
          const params = {
            bucket_name: process.env.S3BUCKET + '/' + process.env.S3BUCKETPROFILE,
            file_name: data.document,
          };
          data.document = this.request.body['document'];
          this.returnData(req, res, resolve, reject, null, data);
        } else {
          data.document = '';
          this.returnData(req, res, resolve, reject, null, data);
        }
      }).catch((err) => {
        this.returnData(req, res, resolve, reject, err, []);
      });
    });
  }
  /**
   * Delete Merchant Document
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  deleteMerchantUser(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);     
      Merchant.findOne({ where: { id: this.request.merchantId } }).then(async (results) => {
        const merchantData = results;
        const merchantUserRelationData = await MerchantUserRelation.findOne({ where: { merchantId: this.request.merchantId, merchantUserId: this.request.params.id } });
        if (merchantUserRelationData && merchantUserRelationData?.stripeSubscriptionId) {
          // await stripe.subscriptions.del(merchantData.stripeSubscriptionId);
          await stripe.subscriptions.update(merchantData.stripeSubscriptionId, { cancel_at_period_end: true });
        }
        ResponseModule.respSuccess(req, res, 1);
      }).catch((err) => {
        ResponseModule.respError(req, res, err.message);
      });
    })
  }
  /**
   * Delete Merchant User Relations
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  removeDocument(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      await MerchantDocuments.destroy({ where: { merchantId: this.request.merchantId, id: this.request.params.id }, force: true });
      ResponseModule.respSuccess(req, res, '1');
    })
  }

  /**
  * Delete Merchant User Relations
  * @param  {object} req
  * @param  {object} res
  * @return  {object} Promise
  */

  deleteMerchantInviteUser(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      await MerchantInviteUsers.destroy({ where: { merchantId: this.request.merchantId, email: this.request.body.email }, force: true });
      ResponseModule.respSuccess(req, res, '1');
    })
  }
  /**
  * Merchant Cover Image
  * @param  {object} req
  * @param  {object} res
  * @return  {object} Promise
  */

  uploadCoverImage(req, res) {
    return new Promise(async (resolve, reject) => {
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
            this.request.body['cover_img'] = fileUploadResponse[0].filename;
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
            this.request.body['cover_img'] = fileUploadResponse[0].filename;
          }
        }
      }
      super.update(this.request, this.response).then(async (data) => {
        if (data != null && Object.keys(file).length !== 0) {
          const params = {
            bucket_name: process.env.S3BUCKET + '/' + process.env.S3BUCKETPROFILE,
            file_name: data.profile_photo,
          };
          data.cover_img = await super.getS3SignatureUrl(params);
        } else {
          data.cover_img = profilePicURL;
          this.returnData(req, res, resolve, reject, null, data);
        }
      }).catch((err) => {
        this.returnData(req, res, resolve, reject, err, []);
      });
    });
  }

  /**
   * MerchantUser completeregistration
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */

  completeregistration(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.params.id = this.request.merchantId;
      this.request.requestType = 'return';
      this.request.body.include = [MerchantDetails];
      const arrCustomerCardLastFours = [];
      const result = await Merchant.findOne({ where: { id: this.request.merchantId } })
      if (result) {
        delete this.request.requestType;
        let merchantData = result;
        let errorFlow = false;
        const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
        if (merchantData) {
          let stripeCustomerId = merchantData.stripeCustomerId;
          if (!stripeCustomerId) {
            const stripecustomer = await stripe.customers.create({
              email: req?.payload?.email,
              name: merchantData.business_name,
            });
            stripeCustomerId = stripecustomer ? stripecustomer.id : '';
            await Merchant.update({ 'stripeCustomerId': stripeCustomerId, 'plan_start_date': this.addDays(0) }, { where: { id: this.request.merchantId } })

            this.addPeopleToEncharge({
              "user": {
                "userId": merchantData.id + '-' + req.payload.id,
                "Stripe": {
                  "Customer-ID": stripeCustomerId
                }
              },       
            });
          }

          //added credit when add the credit card and active plan
          if (merchantData?.referral_refer) {
            const referralMerchant = await Merchant.findOne({ where: { referralLink: merchantData?.referral_refer } });
            if (referralMerchant) {
              if (referralMerchant?.stripeCustomerId) {
                await stripe.customers.createBalanceTransaction(
                  referralMerchant?.stripeCustomerId,
                  {
                    amount: -10 * 100,
                    currency: 'usd',
                    description: 'Referral bonus of the ' + merchantData.business_name + ' (' + merchantData.id + ')'
                  }
                );
              }
              await Merchant.update({ referral_refer: '' }, { where: { id: merchantData.id } });
            }
          }
          //check customer source and validate existing customer card
          try {
            const cards = await this.getCustomerStripeCards(stripeCustomerId);
            if (cards) {
              if (cards.length > 0) {
                for(let j = 0; j < cards.length; j++) {
                  arrCustomerCardLastFours.push(cards[j].last4);
                }
                // const addonPromise = cards.data.map(async (result) => {
                //   arrCustomerCardLastFours.push(result.last4);
                //   return result;
                // })
                // await Promise.all(addonPromise);
              }
            }
            if(this.request.body.stripeToken) {
              const stripeAddedCardData = await stripe.tokens.retrieve(
                this.request.body.stripeToken
              );
              if (stripeAddedCardData && arrCustomerCardLastFours.indexOf(stripeAddedCardData.card.last4) === -1) {
                const stripeCard = await stripe.customers.createSource(
                  stripeCustomerId,
                  { source: this.request.body.stripeToken }
                );
  
                await stripe.customers.update(
                  stripeCustomerId,
                  { default_source: stripeCard.id }
                );
  
                let exipryDate = new Date(stripeCard.exp_year +'-'+stripeCard.exp_month+'-01');
                exipryDate = moment(new Date(exipryDate.getFullYear(), exipryDate.getMonth() + 1, 0)).format('YYYY-MM-DDTHH:mm:ss.sssZ');
                this.addPeopleToEncharge({
                  "user": {
                    "userId": merchantData.id + '-' + req.payload.id,
                    "Creditcardexpiry": exipryDate
                  },       
                });
  
                ResponseModule.respSuccess(req, res, merchantData);
              } else {
                errorFlow = true;
                const customError = new Error('ValidationError');
                customError.name = 'ValidationError';
                customError.errors = [{
                  'field': 'card',
                  'path': 'card',
                  'message': MessageModule.required('CARDALREADYEXIST', 'COMMON', '', '') || 'This card has been already added',
                }];
                ResponseModule.respError(req, res, customError);
              }
            } else {
              await stripe.customers.update(
                stripeCustomerId,
                { default_source: this.request.body.cardId }  
              );

              const stripeCard = await stripe.customers.retrieveSource(
                stripeCustomerId,
                this.request.body.cardId
              );

              let exipryDate = new Date(stripeCard.exp_year +'-'+stripeCard.exp_month+'-01');
              exipryDate = moment(new Date(exipryDate.getFullYear(), exipryDate.getMonth() + 1, 0)).format('YYYY-MM-DDTHH:mm:ss.sssZ');
              this.addPeopleToEncharge({
                "user": {
                  "userId": merchantData.id + '-' + req.payload.id,
                  "Creditcardexpiry": exipryDate
                },       
              });
            }
            
          } catch (err) {
            console.log(err);
            // throw new HttpException({ error: err.message }, err.status)
            errorFlow = true;
            delete this.request.requestType;
            const customError = new Error('ValidationError');
            customError.name = 'ValidationError';
            customError.errors = [{
              'field': 'card',
              'path': 'card',
              'message': MessageModule.required('SOMETHINGWENTWRONG', 'COMMON', '', ''),
            }];
            ResponseModule.respError(req, res, customError);
          }
          if (!errorFlow) {
            const selectedPlan = await PlanPrice.findOne({ include: [Plan], where: { id: merchantData.planPriceId } });
            // this.returnData(req, res, resolve, reject, null, selectedPlan);
            if (selectedPlan && selectedPlan.stripePriceId) {
              try {
                let coupon;
                if (req?.payload?.coupon) {
                  coupon = req?.payload?.coupon;
                }
                if (!coupon) {
                  // const merchantCouponCode = await MerchantCouponCode.findOne({ where: { 'merchant_id': merchantData.id }, order: [['created_at', 'desc']] });
                  const merchantCouponCode = await this.findMerchantCouponById({ 'merchant_id': merchantData.id });     
                  if (merchantCouponCode) {
                    coupon = await Coupon.findOne({ where: { 'id': merchantCouponCode.coupon_id }});
                    await MerchantCouponCode.destroy({ where: { merchant_id: merchantData.id } });
                  }
                } else if(coupon){
                  coupon = await Coupon.findOne({ where: { 'coupon_code': coupon }});
                  await MerchantCouponCode.create({ merchant_id: merchantData.id, merchant_user_id: req.payload.id, coupon_id: coupon.id, coupon_code: coupon.coupon_code })
                  this.addPeopleToEncharge({
                    "user": {
                      "userId": merchantData.id + '-' + req.payload.id,
                      "Coupon": coupon.coupon_code
                    },       
                  });
                  await MerchantUser.update({ 'coupon': ''}, { where: { id: req.payload.id } });
                }

                // try {
                const merchantUsers = await MerchantUserRelation.findAll({ include: MerchantUser, where: { 'merchant_id': merchantData.id } });
                let merchantCount = 1;
                let countCodeAppliedData = coupon ? coupon.stripe_coupon_id : '';
                for (let i = 0; i < merchantUsers.length; i++) {
                  const merchantUser = merchantUsers[i];
                  if(coupon && coupon.users) {
                    if(merchantCount > coupon.users) {
                      countCodeAppliedData = '';
                    }
                  }
                  await this.addMerchantSubscription(merchantData.id, merchantUser.merchant_user, merchantUser.merchantUserId, '', countCodeAppliedData, true);
                  merchantCount++;
                }
                
                const merchantAddons = await MerchantAddon.findAll({ where: { merchantId: merchantData.id, stripeSubscriptionId: {[Op.Op.is]: null}}});
                if (merchantAddons.length > 0) {
                  for (let i = 0; i < merchantAddons.length; i++) {
                    let element = merchantAddons[i];
                    const AddonData = await Addon.findOne({ where: { id: element.addonId } });
                    if (AddonData) {
                      let stripeObject = {
                        customer: merchantData.stripeCustomerId,
                        items: [
                          { price: AddonData.stripePriceId },
                        ],
                        description: AddonData.name + ' - id : ' + AddonData.id + ' (' + merchantData.id + ') Addon'
                      };
                      stripeObject = await this.getPlanEndAndTrialDate(merchantData, stripeObject, false);
                      const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
                      const addonSubscription = await stripe.subscriptions.create(stripeObject);
                      await MerchantAddon.update({stripeSubscriptionId: addonSubscription.id, quantity: 1}, {where: { merchantId: merchantData.id, addonId: AddonData.id}});
                    }
                  }
                }               
                await MerchantUser.update({ 'coupon': ''}, { where: { id: req.payload.id } });
                if(selectedPlan.duration == 1) {
                  await Merchant.update({ 'plan_end_date': this.addMonths(1) }, { where: { id: merchantData.id } });
                  const currentPeriodEnd = this.addMonths(1);
                  let planExipryDate = moment(new Date(currentPeriodEnd.getFullYear(), currentPeriodEnd.getMonth() + 1, 0)).format('YYYY-MM-DDTHH:mm:ss.sssZ');
                  let enchargeObj = {
                    "userId": merchantData.id + '-' + req.payload.id,
                    "PlanEndDate": planExipryDate,
                    "PlanDuration": 'Monthly',
                    "PlanName": selectedPlan?.plan?.name
                  };
                  if(merchantUsers?.length >= 5) {
                    enchargeObj.InvitedUsers = merchantUsers?.length;
                  }
                  await this.addPeopleToEncharge({
                    "user": enchargeObj      
                  });
                } else {
                  await Merchant.update({ 'plan_end_date': this.addMonths(12) }, { where: { id: merchantData.id } });
                  const currentPeriodEnd = this.addMonths(12);
                  let planExipryDate = moment(new Date(currentPeriodEnd.getFullYear(), currentPeriodEnd.getMonth() + 1, 0)).format('YYYY-MM-DDTHH:mm:ss.sssZ');
                  let enchargeObj = {
                    "userId": merchantData.id + '-' + req.payload.id,
                    "PlanEndDate": planExipryDate,
                    "PlanDuration": 'Annually',
                    "PlanName": selectedPlan?.plan?.name
                  };
                  if(merchantUsers?.length >= 5) {
                    enchargeObj.InvitedUsers = merchantUsers?.length;
                  }
                  await this.addPeopleToEncharge({
                    "user": {
                      enchargeObj
                    },
                  });                  
                }
                
                // } catch (err) {
                //   // throw new HttpException({ error: err.message }, err.status)
                //   errorFlow = true;
                //   delete this.request.requestType;
                //   const customError = new Error('ValidationError');
                //   customError.name = 'ValidationError';
                //   customError.errors = [{
                //     'field': 'card',
                //     'path': 'card',
                //     'message': err.message,
                //   }];
                //   ResponseModule.respError(req, res, customError);
                // }
                // const subscriptions = await stripe.subscriptions.create({
                //   customer: stripeCustomerId,
                //   items: [
                //     { price: selectedPlan.stripePriceId },
                //   ],
                //   coupon: this.request.body.coupon_code
                // });
                // await Merchant.update({ 'planPriceId': this.request.body.planPriceId, 'stripeSubscriptionId': subscriptions.id }, { where: { id: this.request.merchantId } })

              } catch (err) {
                // throw new HttpException({ error: err.message }, err.status)
                console.log(err);
                errorFlow = true;
                delete this.request.requestType;
                const customError = new Error('ValidationError');
                customError.name = 'ValidationError';
                customError.errors = [{
                  'field': 'card',
                  'path': 'card',
                  'message': MessageModule.required('SOMETHINGWENTWRONG', 'COMMON', '', ''),
                }];
                ResponseModule.respError(req, res, customError);
              }
            }
            if (!errorFlow) {
              try {
                if (this.request.body.merchant_invite_users && this.request.body.merchant_invite_users.length > 0) {
                  this.inviteUser(this.request, this.response);
                  this.request.body.merchant_invite_users.forEach(async (value) => {
                    await stripe.subscriptions.create({
                      customer: stripeCustomerId,
                      items: [
                        { price: selectedPlan.stripePriceId },
                      ],
                    });
                  });
                }

                if (this.request.body.extraAddonSelected.length > 0) {
                  await MerchantAddon.destroy({ where: { merchantId: merchantData.id } })
                  let extraAddonSelected = this.request.body.extraAddonSelected;
                  extraAddonSelected.forEach(async (element) => {
                    const AddonData = await Addon.findOne({ where: { id: element } });
                    const addonSubscription = await stripe.subscriptions.create({
                      customer: stripeCustomerId,
                      items: [
                        { price: AddonData.stripePriceId },
                      ]
                    });
                    await MerchantAddon.create({ merchantId: merchantData.id, addonId: element, stripeSubscriptionId: addonSubscription.id, quantity: 1 })
                  });
                }
                delete this.request.requestType;
                ResponseModule.respSuccess(req, res, merchantData);
              } catch (error) {
                // throw new HttpException({ error: error.message }, error.status)
                delete this.request.requestType;
                // this.returnData(req, res, resolve, reject, error.message, []);
                const customError = new Error('ValidationError');
                customError.name = 'ValidationError';
                customError.errors = [{
                  'field': 'card',
                  'path': 'card',
                  'message': MessageModule.required('SOMETHINGWENTWRONG', 'COMMON', '', ''),
                }];
                ResponseModule.respError(req, res, customError);
              }
            }
          }
        }
      } else {
        delete this.request.requestType;
        const customError = new Error('ValidationError');
        customError.name = 'ValidationError';
        customError.errors = [{
          'field': 'card',
          'path': 'card',
          'message': MessageModule.required('SOMETHINGWENTWRONG', 'COMMON', '', ''),
        }];
        ResponseModule.respError(req, res, customError);
      }
    });
  }
  /**
   * MerchantUser completeregistration
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */

  updateMerchantPlan(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.params.id = this.request.merchantId;
      this.request.requestType = 'return';
      this.request.body.include = [MerchantDetails];
      super.view(this.request, this.response).then(async (result) => {
        delete this.request.requestType;
        let merchantData = result;
        let errorFlow = false;
        let relatedPlanId;
        let relatedPlanName;
        let currentPlanName;
        let currentPlanCoupon = 0;
        let usedCouponCount = 0;
        const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
        if (this.request.body.validateCoupon) {
          let validCoupon = true;
          const today = moment(new Date()).format('YYYY-MM-DD');
          let errorMessage = MessageModule.required('INVALIDCOUPONCODE', 'COMMON', '', '');

          let couponData ;

          if (this.request.body.apply != 0) {
            couponData = await Coupon.findOne({ include: Plan, where: { coupon_code: this.request.body.coupon_code, new_workspace_only: {[Op.Op.or]: [null, 0]}}});
          }else {
            couponData = await Coupon.findOne({ include: Plan, where: { coupon_code: this.request.body.coupon_code}});
          }

          let currentCoupon;
          if(couponData) {
            // currentCoupon = await MerchantCouponCode.findOne({where: {merchant_id: merchantData.id, coupon_id: couponData.id}, paranoid: false});
            currentCoupon = await this.findMerchantCouponById({ 'merchant_id': merchantData.id, coupon_id: couponData.id }, false); 
          }              
          if(currentCoupon) {
            errorMessage = MessageModule.required('COUPONCODEALREADAPPLIED', 'COMMON', '', '');
          }
          if (couponData && !currentCoupon) {
            const planPrice = await PlanPrice.findOne({ include: Plan, where: { id: this.request.body.planPrice } });
            const selectedPlanPrice = await PlanPrice.findOne({ where: { id: merchantData.planPriceId } });
            const couponPlans = await CouponPlan.findAll({ include: Plan, where: { couponId: couponData.id } });

            if (validCoupon) {
              if (merchantData?.coupon != this.request.body.coupon_code && couponData) {
                usedCouponCount = couponData.used_qty;
              }

              if (couponData.quantity > 0 && usedCouponCount >= couponData.quantity) {
                validCoupon = false;
                errorMessage = MessageModule.required('COUPONUSED', 'COMMON', '', '');
              }
              if (couponData.start_date && couponData.start_date > today) {
                validCoupon = false;
                errorMessage = MessageModule.required('COUPONNOTACTIVATEYET', 'COMMON', '', '');
              }
              if (couponData.end_date && couponData.end_date < today) {
                validCoupon = false;
                errorMessage = MessageModule.required('COUPONEXPIRED', 'COMMON', '', '');
              }
            }

            let arrCouponPlans = [];
            if(couponPlans) {
              for(let c = 0; c < couponPlans.length; c++) {
                arrCouponPlans.push(couponPlans[c].plan.id);
              }
            }
            if (validCoupon && couponPlans && arrCouponPlans.indexOf(planPrice.planId) <= -1) {
              relatedPlanId = couponPlans[0].plan.id;
              relatedPlanName = couponPlans[0].plan.name;
              currentPlanName = planPrice.plan.name;
              if (arrCouponPlans.indexOf(selectedPlanPrice.planId) >= 0) {
                currentPlanCoupon = 1;
              }
              validCoupon = false;
              errorMessage = 'INVALIDCOUPONCODEFORTHISPLAN';
            }

            if (validCoupon) {
              let merchantUsers = await MerchantUserRelation.findAll({ include: MerchantUser, where: { 'merchant_id': this.request.merchantId } });

              let discount = couponData.discount;
              let singleDiscount = couponData.discount;
              if (couponData.discount_type == 1) {
                discount = ((couponData.discount * planPrice.totalPrice) / 100) * merchantUsers?.length;
                singleDiscount = ((couponData.discount * planPrice.totalPrice) / 100);
              }

              const data = {
                coupon: couponData.coupon_code + ' (' + (couponData.discount_type == 2 ? couponData.discount.toLocaleString('en-US', { style: 'currency', currency: 'USD' }) : couponData.discount + '% off') + ')',
                discount: discount
              };

              if (this.request.body.apply == 1) {
                let stripeCustomerId = merchantData.stripeCustomerId;
                //when there are 100% discount
                if(req.body.expired_screen && singleDiscount == planPrice.totalPrice && !stripeCustomerId) {
                  const stripecustomer = await stripe.customers.create({
                    email: req?.payload?.email,
                    name: merchantData.business_name,
                  });
                  stripeCustomerId = stripecustomer ? stripecustomer.id : '';
                  await Merchant.update({ 'stripeCustomerId': stripeCustomerId }, { where: { id: merchantData.id } });

                  let merchantCount = 1;                  
                  let countCodeAppliedData = couponData ? couponData.stripe_coupon_id : '';                  
                  for (let i = 0; i < merchantUsers.length; i++) {
                    const merchantUser = merchantUsers[i];
                    if(couponData && couponData.users) {
                      if(merchantCount > couponData.users) {
                        countCodeAppliedData = '';
                      }
                    }
                    await this.addMerchantSubscription(merchantData.id, merchantUser.merchant_user, merchantUser.merchantUserId, '', countCodeAppliedData, true);
                    merchantCount++;
                  }
                }
                await Coupon.update({ 'used_qty': couponData.used_qty + 1 }, { where: { id: couponData.id } })
                if (couponData) {
                  await MerchantCouponCode.destroy({ where: { merchant_id: merchantData.id } });
                  await MerchantCouponCode.create({ merchant_id: merchantData.id, merchant_user_id: req.payload.id, coupon_id: couponData.id, coupon_code: couponData.coupon_code });
                  this.addPeopleToEncharge({
                    "user": {
                      "userId": merchantData.id + '-' + req.payload.id,
                      "Coupon": couponData.coupon_code
                    },       
                  });
                  await Merchant.update({ 'coupon': '' }, { where: { id: merchantData.id } })
                }
                //get updated merchant users
                merchantUsers = await MerchantUserRelation.findAll({ include: MerchantUser, where: { 'merchant_id': this.request.merchantId } });
                
                try {
                  for (let i = 0; i < merchantUsers.length; i++) {
                    const merchantUser = merchantUsers[i];
                    if (merchantUser.stripeSubscriptionId) {
                      await stripe.subscriptions.update(
                        merchantUser.stripeSubscriptionId,
                        { coupon: couponData.stripe_coupon_id }
                      );
                    } else {
                      if (discount == planPrice.price) {
                        let newTrialEndDate = merchantData?.trial_end_date;
                        if (planPrice?.duration == 1) {
                          let addMonths = 1;
                          if (planPrice?.plan?.duration == 'forever') {
                            addMonths = 50000;
                          } else if (planPrice?.plan?.duration == 'once') {
                            addMonths = 1;
                          } else if (planPrice?.plan?.duration == 'multiple') {
                            addMonths = planPrice?.plan?.duration_in_months;
                          }
                          newTrialEndDate = moment(new Date(merchantData?.trial_end_date)).add(addMonths, 'months').format('YYYY-MM-DD');
                        } else if (planPrice?.duration == 12) {
                          let addYears = 1;
                          if (planPrice?.plan?.duration == 'forever') {
                            addYears = 50000;
                          } else if (planPrice?.plan?.duration == 'once') {
                            addYears = 1;
                          } else if (planPrice?.plan?.duration == 'multiple') {
                            addYears = planPrice?.plan?.duration_in_months;
                          }
                          newTrialEndDate = moment(new Date(merchantData?.trial_end_date)).add(addYears, 'years').format('YYYY-MM-DD');
                        }
                        await Merchant.update({ 'trial_end_date': newTrialEndDate, 'plan_end_date': newTrialEndDate },  { where: { id: merchantData.id } });
                      }
                    }
                  }
                } catch (err) {
                  // throw new HttpException({ error: err.message }, err.status)
                  errorFlow = true;
                  delete this.request.requestType;
                  const customError = new Error('ValidationError');
                  customError.name = 'ValidationError';
                  customError.errors = [{
                    'field': 'card',
                    'path': 'card',
                    'message': err.message,
                  }];
                  ResponseModule.respError(req, res, customError);
                }
              }
              delete this.request.requestType;
              this.returnData(req, res, resolve, reject, null, data);
            } else {
              const customError = new Error('ValidationError');
              customError.name = 'ValidationError';
              customError.errors = [{
                'field': 'coupon',
                'path': 'errors',
                'message': errorMessage,
              }];
              delete this.request.requestType;
              ResponseModule.respError(req, res, customError, { relatedPlanId: relatedPlanId, relatedPlanName: relatedPlanName, currentPlanName: currentPlanName, currentPlanCoupon: currentPlanCoupon });
            }
          } else {
            // throw new HttpException({ error: err.message }, err.status)
            const customError = new Error('ValidationError');
            customError.name = 'ValidationError';
            customError.errors = [{
              'field': 'coupon',
              'path': 'errors',
              'message': errorMessage,
            }];
            delete this.request.requestType;
            ResponseModule.respError(req, res, customError);
          }
        } else {
          if (merchantData) {
            let stripeCustomerId = merchantData.stripeCustomerId;
            if (!stripeCustomerId) {
              // const stripecustomer = await stripe.customers.create({
              //   email: merchantData.merchant_details.business_email,
              //   name: merchantData.business_name,
              // });
              // stripeCustomerId = stripecustomer ? stripecustomer.id : '';
              // await Merchant.update({ 'stripeCustomerId': stripeCustomerId }, { where: { id: this.request.merchantId } })
            }

            // const merchantCreatedDate = new Date(merchantData.plan_end_date);
            // const todaysDate = new Date();
            // const merchantRemainingDays = Math.ceil((todaysDate.getTime() - merchantCreatedDate.getTime()) / (1000 * 60 * 60 * 24));
            
            if (!errorFlow) {
              // this.returnData(req, res, resolve, reject, null, selectedPlan);
              if (this.request.body.update_new_plan) {
                const selectedPlanPrice = await PlanPrice.findOne({ where: { planId: this.request.body.plan, duration: 1 } });
                this.request.body.planPriceId = selectedPlanPrice.id;
                merchantData.planPriceId = this.request.body.planPriceId;
                
              }

              if (merchantData.stripeSubscriptionId) {
                if (this.request.body.planPriceId) {
                  let selectedPlan = await PlanPrice.findOne({ include: [Plan], where: { id: this.request.body.planPriceId } });
                  if (selectedPlan && selectedPlan.stripePriceId) {
                    let coupon;
                    if (this.request.body.coupon_code && this.request.body.coupon_code.length > 0 && !this.request.body.expired_screen) {
                      coupon = await Coupon.findOne({ where: { 'coupon_code': this.request.body.coupon_code } });
                    }
                    try {
                      const merchantUsers = await MerchantUserRelation.findAll({ include: MerchantUser, where: { 'merchant_id': this.request.merchantId } });
                      let merchantCount = 1;
                      let countCodeAppliedData = coupon ? coupon.stripe_coupon_id : '';
                      for (let i = 0; i < merchantUsers.length; i++) {
                          const merchantUser = merchantUsers[i];
                          if(coupon && coupon.users) {
                            if(merchantCount > coupon.users) {
                              countCodeAppliedData = '';
                            }
                          }
                          await this.addMerchantSubscription(this.request.merchantId, merchantUser.merchant_user, merchantUser.merchantUserId, merchantUser.stripeSubscriptionId, countCodeAppliedData, false, selectedPlan);
                          merchantCount++;
                        }

                      if (coupon) {
                        await MerchantCouponCode.destroy({ where: { merchant_id: merchantData.id } });
                        await MerchantCouponCode.create({ merchant_id: merchantData.id, merchant_user_id: req.payload.id, coupon_id: coupon.id, coupon_code: coupon.coupon_code });
                        this.addPeopleToEncharge({
                          "user": {
                            "userId": merchantData.id + '-' + req.payload.id,
                            "Coupon": coupon.coupon_code
                          },       
                        });
                      } else {
                        this.addPeopleToEncharge({
                          "user": {
                            "userId": merchantData.id + '-' + req.payload.id,
                            "Coupon": ''
                          },       
                        });
                      }

                      this.addPeopleToEncharge({
                        "user": {
                          "userId": merchantData.id + '-' + req.payload.id,
                          "PlanName": selectedPlan?.plan?.name
                        },       
                      });

                      //remove old addons not exist in the current plan  
                      const merchantAddon = await MerchantAddon.findAll({where: {merchantId: this.request.merchantId}});
                      this.request.body.removedAddons = [];
                      for(let i = 0; i < merchantAddon.length; i++) {
                        const planAddons = await AddonPlan.findOne({where: {planId: selectedPlan?.plan?.id, addonId: merchantAddon[i].addonId}});                    
                        if(!planAddons) {
                          this.request.body.removedAddons.push(merchantAddon[i].id); 
                        }
                      } 
                     
                      //remove old addons not exist in the current plan
                      const removedAddons = this.request.body.removedAddons ? this.request.body.removedAddons : [];
                      if (removedAddons.length > 0) {
                        for (let i = 0; i < removedAddons.length; i++) {
                          let element = removedAddons[i];                  
                          const merAddon = await MerchantAddon.findOne({ where: { merchantId: merchantData.id, id: element } });
                          if (merAddon) {
                            if(merAddon.stripeSubscriptionId) {
                              await stripe.subscriptions.update(merAddon.stripeSubscriptionId, { cancel_at_period_end: true });
                            }                    
                            await MerchantAddon.destroy({ where: { merchantId: merchantData.id, id: element } });
                          }
                        }
                      }

                      this.returnData(req, res, resolve, reject, null, merchantData);
                    } catch (err) {
                      // throw new HttpException({ error: err.message }, err.status)
                      errorFlow = true;
                      delete this.request.requestType;
                      const customError = new Error('ValidationError');
                      customError.name = 'ValidationError';
                      customError.errors = [{
                        'field': 'card',
                        'path': 'card',
                        'message': err.message,
                      }];
                      ResponseModule.respError(req, res, customError);
                    }
                  }
                } else {
                  if (!errorFlow) {
                    try {
                      if (this.request.body.merchant_invite_users && this.request.body.merchant_invite_users.length > 0) {
                        this.inviteUser(this.request, this.response);
                      }
                      //remove addones
                      const removedAddons = this.request.body.removedAddons ? this.request.body.removedAddons : [];
                      if (removedAddons.length > 0) {
                        for (let i = 0; i < removedAddons.length; i++) {
                          let element = removedAddons[i];                  
                          const merAddon = await MerchantAddon.findOne({ where: { merchantId: merchantData.id, id: element } });
                          if (merAddon) {
                            if(merAddon.stripeSubscriptionId) {
                              await stripe.subscriptions.update(merAddon.stripeSubscriptionId, { cancel_at_period_end: true });
                            }                    
                            await MerchantAddon.destroy({ where: { merchantId: merchantData.id, id: element } });
                          }
                        }
                      }

                      const extraAddonSelected = this.request.body.extraAddonSelected ? this.request.body.extraAddonSelected : [];
                      if (extraAddonSelected.length > 0) {
                        for (let i = 0; i < extraAddonSelected.length; i++) {
                          let element = extraAddonSelected[i];
                          if (element > 0) {
                            const AddonData = await Addon.findOne({ where: { id: element } });
                            if (AddonData) {
                              let stripeObject = {
                                customer: merchantData.stripeCustomerId,
                                items: [
                                  { price: AddonData.stripePriceId },
                                ],
                                description: AddonData.name + ' - id : ' + AddonData.id + ' (' + merchantData.id + ') Addon'
                              };
                              stripeObject = await this.getPlanEndAndTrialDate(merchantData, stripeObject, false, 'addon');
                              const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
                              const addonSubscription = await stripe.subscriptions.create(stripeObject);
                              await MerchantAddon.create({ merchantId: merchantData.id, addonId: element, stripeSubscriptionId: addonSubscription.id, quantity: 1 })
                            }
                          }
                        }
                      }
                      delete this.request.requestType;
                      this.returnData(req, res, resolve, reject, null, merchantData);
                    } catch (error) {
                      delete this.request.requestType;
                      this.returnData(req, res, resolve, reject, error.message, []);
                    }
                  }
                }
              } else {
                await Merchant.update({ 'planPriceId': this.request.body.planPriceId }, { where: { id: merchantData.id } });
                let coupon;
                
                if (this.request.body.coupon_code && this.request.body.coupon_code.length > 0) {
                  coupon = await Coupon.findOne({ where: { 'coupon_code': this.request.body.coupon_code } });
                  if (coupon && !this.request.body.expired_screen) {
                    await MerchantCouponCode.destroy({ where: { merchant_id: merchantData.id } });
                    await MerchantCouponCode.create({ merchant_id: merchantData.id, merchant_user_id: req.payload.id, coupon_id: coupon.id, coupon_code: coupon.coupon_code });
                    this.addPeopleToEncharge({
                      "user": {
                        "userId": merchantData.id + '-' + req.payload.id,
                        "Coupon": coupon.coupon_code
                      },       
                    });
                  }
                } else {
                  await MerchantCouponCode.destroy({ where: { merchant_id: merchantData.id } });
                }
                const removedAddons = this.request.body.removedAddons ? this.request.body.removedAddons : [];
                if (removedAddons.length > 0) {
                  for (let i = 0; i < removedAddons.length; i++) {
                    let element = removedAddons[i];
                    const merAddon = await MerchantAddon.findOne({ where: { merchantId: merchantData.id, id: element } });
                    if (merAddon) {                      
                      await MerchantAddon.destroy({ where: { merchantId: merchantData.id, id: element } });
                    }
                  }
                }
                const extraAddonSelected = this.request.body.extraAddonSelected ? this.request.body.extraAddonSelected : [];
                if (extraAddonSelected.length > 0) {
                  for (let i = 0; i < extraAddonSelected.length; i++) {
                    let element = extraAddonSelected[i];
                    if (element > 0) {
                      const AddonData = await Addon.findOne({ where: { id: element } });
                      if (AddonData) {
                        await MerchantAddon.create({ merchantId: merchantData.id, addonId: element, quantity: 1 })
                      }
                    }
                  }
                }
                delete this.request.requestType;
                this.returnData(req, res, resolve, reject, null, merchantData);
              }
            }
          }
        }
      }).catch((err) => {
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, err, []);
      });
    });
  }

  /**
   * MerchantUser Invoice
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */

  addcreditcard(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      const arrCustomerCardLastFours = [];
      Merchant.findOne({ where: { id: this.request.merchantId } }).then(async (results) => {
        let merchantData = results;
        let stripeCustomerId = merchantData.stripeCustomerId;
        const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
        if (!stripeCustomerId) {
          try {
            const stripecustomer = await stripe.customers.create({
              email: req.payload.email,
              name: merchantData.business_name,
            });

            stripeCustomerId = stripecustomer ? stripecustomer.id : '';
            await Merchant.update({ 'stripeCustomerId': stripeCustomerId }, { where: { id: merchantData.id } })
          } catch (err) {
            ResponseModule.respError(req, res, err.message);
          }
          let coupon_code;
          let coupon;
          if (req?.payload?.coupon) {
            coupon_code = req?.payload?.coupon;
          }
          if (!coupon_code) {
            // const merchantCouponCode = await MerchantCouponCode.findOne({ where: { 'merchant_id': merchantData.id }, order: [['created_at', 'desc']] });
            const merchantCouponCode = await this.findMerchantCouponById({ 'merchant_id': merchantData.id }); 
            if (merchantCouponCode) {
              coupon = await Coupon.findOne({ where: { 'id': merchantCouponCode.coupon_id }, paranoid: false });
              coupon_code = coupon.stripe_coupon_id;
              // await MerchantCouponCode.create({merchant_id: merchantData.id, merchant_user_id: req.payload.id, coupon_id: coupon.id, coupon_code: coupon.coupon_code})
            }
          } else if(coupon_code){
             coupon = await Coupon.findOne({ where: { 'coupon_code': coupon_code }});
            await MerchantCouponCode.create({ merchant_id: merchantData.id, merchant_user_id: req.payload.id, coupon_id: coupon.id, coupon_code: coupon.coupon_code })
            this.addPeopleToEncharge({
              "user": {
                "userId": merchantData.id + '-' + req.payload.id,
                "Coupon": coupon.coupon_code
              },       
            });
            await MerchantUser.update({ 'coupon': ''}, { where: { id: req.payload.id } });
            coupon_code = coupon.stripe_coupon_id;
          }
          const merchantUsers = await MerchantUserRelation.findAll({ include: MerchantUser, where: { 'merchant_id': merchantData.id } });
          let merchantCount = 1;
          for (let i = 0; i < merchantUsers.length; i++) {
            const merchantUser = merchantUsers[i];
            if(coupon && coupon.users) {
              if(merchantCount > coupon.users) {
                coupon_code = '';
              }
            }
            this.addMerchantSubscription(merchantData.id, merchantUser.merchant_user, merchantUser.merchantUserId, '', coupon_code, true);
            merchantCount++;
          }
          
          const merchantAddons = await MerchantAddon.findAll({ where: { merchantId: merchantData.id, stripeSubscriptionId: {[Op.Op.is]: null}}});
          if (merchantAddons.length > 0) {
            for (let i = 0; i < merchantAddons.length; i++) {
              let element = merchantAddons[i];
              const AddonData = await Addon.findOne({ where: { id: element.addonId } });
              if (AddonData) {
                let stripeObject = {
                  customer: merchantData.stripeCustomerId,
                  items: [
                    { price: AddonData.stripePriceId },
                  ],
                  description: AddonData.name + ' - id : ' + AddonData.id + ' (' + merchantData.id + ') Addon'
                };
                stripeObject = await this.getPlanEndAndTrialDate(merchantData, stripeObject, false);
                const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
                const addonSubscription = await stripe.subscriptions.create(stripeObject);
                await MerchantAddon.update({stripeSubscriptionId: addonSubscription.id, quantity: 1}, {where: { merchantId: merchantData.id, addonId: AddonData.id}});
              }
            }
          }
          // if(coupon_code) {
          // const coupon = await Coupon.findOne({where: {'coupon_code': coupon_code}});
          // await MerchantCouponCode.create({merchant_id: merchantData.id, merchant_user_id: req.payload.id, coupon_id: coupon.id, coupon_code: coupon.coupon_code})
          // }
          await MerchantUser.update({ 'coupon': '' }, { where: { id: req.payload.id } });

          //added credit when add the credit card
          if (merchantData?.referral_refer) {
            const referralMerchant = await Merchant.findOne({ where: { referralLink: merchantData?.referral_refer } });
            if (referralMerchant) {
              if (referralMerchant?.stripeCustomerId) {
                await stripe.customers.createBalanceTransaction(
                  referralMerchant?.stripeCustomerId,
                  {
                    amount: -10 * 100,
                    currency: 'usd',
                    description: 'Referral bonus of the ' + merchantData.business_name + ' (' + merchantData.id + ')'
                  }
                );
              }
              await Merchant.update({ referral_refer: '' }, { where: { id: merchantData.id } });
            }
          }
        }
        if (stripeCustomerId) {
          try {
            const cards = await this.getCustomerStripeCards(stripeCustomerId);            
            if (cards) {
              if (cards.length > 0) {
                for(let j = 0; j < cards.length; j++) {
                  arrCustomerCardLastFours.push(cards[j].last4);
                }
                // const addonPromise = cards.map(async (result) => {
                //   arrCustomerCardLastFours.push(result.last4);
                //   return result;
                // })
                // await Promise.all(addonPromise);
              }
            }
            const stripeAddedCardData = await stripe.tokens.retrieve(
              this.request.body.stripeToken
            );
            if (stripeAddedCardData && arrCustomerCardLastFours.indexOf(stripeAddedCardData.card.last4) === -1) {
              const stripeCard = await stripe.customers.createSource(
                stripeCustomerId,
                { source: this.request.body.stripeToken }
              );
              if (this.request.body.isDefault) {
                const customer = await stripe.customers.update(
                  stripeCustomerId,
                  { default_source: stripeCard.id }
                );
              }
              let exipryDate = new Date(stripeCard.exp_year +'-'+stripeCard.exp_month+'-01');
              exipryDate = moment(new Date(exipryDate.getFullYear(), exipryDate.getMonth() + 1, 0)).format('YYYY-MM-DDTHH:mm:ss.sssZ');
              if (this.request.body.isDefault) {
                this.addPeopleToEncharge({
                  "user": {
                    "userId": merchantData.id + '-' + req.payload.id,
                    "Creditcardexpiry": exipryDate,
                    "Stripe": {
                      "Customer-ID": stripeCustomerId,
                    }
                  },       
                });
              } else {
                this.addPeopleToEncharge({
                  "user": {
                    "userId": merchantData.id + '-' + req.payload.id,
                    "Stripe": {
                      "Customer-ID": stripeCustomerId,
                    }
                  },       
                });
              }
              ResponseModule.respSuccess(req, res, stripeCard);
            } else {
              const customError = new Error('ValidationError');
              customError.name = 'ValidationError';
              customError.errors = [{
                'field': 'card',
                'path': 'card',
                'message': MessageModule.required('CARDALREADYEXIST', 'COMMON', '', '') || 'This card has been already added',
              }];
              ResponseModule.respError(req, res, customError);
            }
          } catch (err) {
            ResponseModule.respError(req, res, err.message);
          }
        } else {
          ResponseModule.respSuccess(req, res, [])
        }
      }).catch((err) => {
        // ResponseModule.respError(req, res, err.message);
      });
    });
  }

  /**
    * MerchantUser Invoice
    * @param  {object} req
    * @param  {object} res
    * @return  {object} Promise
    */

  setdefaultcard(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      Merchant.findOne({ where: { id: this.request.merchantId } }).then(async (results) => {
        let merchantData = results;
        let stripeCustomerId = merchantData.stripeCustomerId;
        const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

        try {
          let customer = {}
          if (this.request.body.isDefault) {
            customer = await stripe.customers.update(
              stripeCustomerId,
              { default_source: this.request.body.cardId }
            );

            const stripeCard = await stripe.customers.retrieveSource(
              stripeCustomerId,
              this.request.body.cardId 
            );
            
            let exipryDate = new Date(stripeCard.exp_year +'-'+stripeCard.exp_month+'-01');
            exipryDate = moment(new Date(exipryDate.getFullYear(), exipryDate.getMonth() + 1, 0)).format('YYYY-MM-DDTHH:mm:ss.sssZ');
            this.addPeopleToEncharge({
              "user": {
                "userId": merchantData.id + '-' + req.payload.id,
                "Creditcardexpiry": exipryDate
              },       
            });
          }
          ResponseModule.respSuccess(req, res, customer);
        } catch (err) {
          ResponseModule.respError(req, res, err.message);
        }


      }).catch((err) => {
        ResponseModule.respError(req, res, err.message);
      });
    })
  }

  /**
   * MerchantUser Invoice
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */

  getinvoice(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      Merchant.findOne({ where: { id: this.request.merchantId } }).then(async (results) => {
        let merchantData = results;
        if (merchantData.stripeCustomerId) {
          const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
          let stripeCustomerId = merchantData.stripeCustomerId;
          try {
            const invoices = await stripe.invoices.list({
              customer: stripeCustomerId,
              limit: 50,
            });
            ResponseModule.respSuccess(req, res, invoices.data);
          } catch (err) {
            ResponseModule.respError(req, res, err.message);
          }
        } else {
          ResponseModule.respSuccess(req, res, []);
        }
      }).catch((err) => {
        // ResponseModule.respError(req, res, err.message);
      });
    });
  }

  /**
   * MerchantUser Customer Card
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  getcustomercard(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      Merchant.findOne({ where: { id: this.request.merchantId } }).then(async (results) => {
        let merchantData = results;
        if (merchantData.stripeCustomerId) {
          const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
          let stripeCustomerId = merchantData.stripeCustomerId;
          let cards = []
          try {
            const customer = await stripe.customers.retrieve(
              stripeCustomerId
            );
            if(customer && !customer.deleted){
            cards = await this.getCustomerStripeCards(stripeCustomerId);

            }
           

            ResponseModule.respSuccess(req, res, { cards: cards, customer: customer });
          } catch (err) {
            ResponseModule.respError(req, res, err.message);
          }
        } else {
          ResponseModule.respSuccess(req, res, [])
        }
      }).catch((err) => {
        // ResponseModule.respError(req, res, err.message);
      });
    });
  }

  /**
   * MerchantUser Transactions
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  gettransactions(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      Merchant.findOne({ where: { id: this.request.merchantId } }).then(async (results) => {
        let merchantData = results;
        if (merchantData.stripeCustomerId) {
          const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
          let stripeCustomerId = merchantData.stripeCustomerId;
          const plans = await Plan.findAll({ paranoid: false, raw: true });
          const addons = await Addon.findAll({ paranoid: false, raw: true });
          const merchantCouponHistory = await MerchantCouponCode.findAll({  where: { 'merchant_id': merchantData.id }, order: [['created_at', 'asc']], paranoid: false });
          try {
            const charges = await stripe.subscriptions.list({
              customer: stripeCustomerId,
              limit: 100,
              status: 'all'
            });
            let transData = [];
            for (let i = 0; i < charges.data.length; i++) {
              const charges_data = charges.data[i];
              if (charges_data.description) {
                if (charges_data.description?.indexOf('Addon') <= -1) {
                  let index = plans.findIndex(val => val.stripeProductId == charges_data?.plan?.product);
                  charges_data.plan_name = plans[index].name;
                  charges_data.description_new = charges_data?.description?.split("-")[1]?.split("(")[0];
                } else {
                  let index = addons.findIndex(val => val.stripeProductId == charges_data?.plan?.product);
                  charges_data.plan_name = 'Addon: ' + addons[index].name;
                  charges_data.description_new = charges_data?.description?.split("-")[0];
                }
              }
              charges_data.amount_new = charges_data?.plan?.amount;
              charges_data.date_new = charges_data.canceled_at ? charges_data.canceled_at : charges_data.created;
              if (charges_data?.discount?.coupon?.amount_off) {
                charges_data.amount_new = charges_data?.plan?.amount - (charges_data?.discount?.coupon?.amount_off / 100);
              }
              if (charges_data?.discount?.coupon?.percent_off) {
                charges_data.amount_new = charges_data?.plan?.amount - (charges_data?.plan?.amount * (charges_data?.discount?.coupon?.percent_off / 100));
              }

              transData.push(charges_data);
            }

            for(let i = 0; i < merchantCouponHistory.length; i++) {
              let couponRecord = await Coupon.findOne({ where: { id: merchantCouponHistory[i].coupon_id }, paranoid: false });
              transData.push({
                plan_name: 'Coupon - ' + couponRecord.coupon_code,
                status: 'active',
                date_new: Math.floor((new Date(merchantCouponHistory[i].created_at)).getTime() / 1000),
                description_new: 'Coupon ' + couponRecord.coupon_code + ' applied successfully',
                amount_new: (couponRecord.discount_type == 2 ? "$" : "") + couponRecord.discount + (couponRecord.discount_type == 1 ? "%" : ""),
                discountApplied: 1
              });
              // console.log(transData);
            }
            transData.sort((a, b) => {  
              return a.date_new <= b.date_new
                ? 1
                : -1
            })
            ResponseModule.respSuccess(req, res, transData)
          } catch (err) {
            ResponseModule.respError(req, res, err.message);
          }
        } else {
          ResponseModule.respSuccess(req, res, []);
        }
      }).catch((err) => {
        // ResponseModule.respError(req, res, err.message);
      });
    });
  }
  /**
    * MerchantUser Delete Customer Cards
    * @param  {object} req
    * @param  {object} res
    * @return  {object} Promise
    */
  deletecustomercards(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      const cardId = this.request.params.id;
      Merchant.findOne({ where: { id: this.request.merchantId } }).then(async (results) => {
        let merchantData = results;
        if (merchantData.stripeCustomerId) {
          const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
          let stripeCustomerId = merchantData.stripeCustomerId;
          try {
            const stripeCard = await stripe.customers.deleteSource(
              stripeCustomerId,
              cardId
            );
            ResponseModule.respSuccess(req, res, stripeCard)
          } catch (err) {
            ResponseModule.respError(req, res, err.message);
          }
        } else {
          ResponseModule.respSuccess(req, res, []);
        }
      }).catch((err) => {
        // ResponseModule.respError(req, res, err.message);
      });
    });
  }

  /**
  * Merchant Clause Create
  * @param  {object} req
  * @param  {object} res
  * @return  {object} Promise
  */
  addMerchantClauses(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.requestType = 'return';
      this.request.body.merchantId = this.request.merchantId;
      MerchantClauses.create(this.request.body).then(async (data) => {
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, null, data);
      }).catch((err) => {
        this.returnData(req, res, resolve, reject, err, []);
      });
    });
  }

  /**
  * Merchant Clause Remove
  * @param  {object} req
  * @param  {object} res
  * @return  {object} Promise
  */
  removeMerchantClauses(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.requestType = 'return';
      MerchantClauses.destroy({ where: { merchantId: this.request.merchantId, id: this.request.params.id } }).then(async (data) => {
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, null, data);
      }).catch((err) => {
        this.returnData(req, res, resolve, reject, err, []);
      });
    });
  }

  /**
  * Merchant Clause Update
  * @param  {object} req
  * @param  {object} res
  * @return  {object} Promise
  */
  updateMerchantClauses(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.requestType = 'return';
      MerchantClauses.update(this.request.body, { where: { merchantId: this.request.merchantId, id: this.request.params.id } }).then(async (data) => {
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, null, data);
      }).catch((err) => {
        this.returnData(req, res, resolve, reject, err, []);
      });
    });
  }


  /**
  * Merchant Clause Create
  * @param  {object} req
  * @param  {object} res
  * @return  {object} Promise
  */
  addMerchantCustomCost(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.requestType = 'return';
      this.request.body.merchantId = this.request.merchantId;
      MerchantCustomCosts.create(this.request.body).then(async (data) => {
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, null, data);
      }).catch((err) => {
        this.returnData(req, res, resolve, reject, err, []);
      });
    });
  }

  /**
  * Merchant Clause Remove
  * @param  {object} req
  * @param  {object} res
  * @return  {object} Promise
  */
  removeMerchantCustomCost(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.requestType = 'return';
      MerchantCustomCosts.destroy({ where: { merchantId: this.request.merchantId, id: this.request.params.id } }).then(async (data) => {
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, null, data);
      }).catch((err) => {
        this.returnData(req, res, resolve, reject, err, []);
      });
    });
  }


  /**
  * Merchant Clause Create
  * @param  {object} req
  * @param  {object} res
  * @return  {object} Promise
  */
  getDateTime(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      let date = new Date();
      let merchantDate = moment(date).tz(this.request.body.timezone ? this.request.body.timezone : "America/Los_Angeles").format('DD MMM YYYY');
      let merchantTime = moment(date).tz(this.request.body.timezone ? this.request.body.timezone : "America/Los_Angeles").format('h:mm a');
      let data = {};
      data['date'] = merchantDate;
      data['time'] = merchantTime;
      this.returnData(req, res, resolve, reject, null, data);
    });
  }

  /**
  * Find merchant
  * @param  {object} req
  * @param  {object} res
  * @return  {object} Promise
  */
  findMerchant(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.requestType = 'return';
      if (this.request.body.filter.email) {
        MerchantUser.findOne({ where: { email: this.request.body.filter.email } }).then(async (data) => {
          if (data) {
            ResponseModule.respSuccess(req, res, { 'exists': true });
          } else {
            ResponseModule.respSuccess(req, res, { 'exists': false });
          }
        }).catch((err) => {
          ResponseModule.respSuccess(req, res, { 'exists': false });
        });
      } else {
        super.index(this.request, this.response).then(async (data) => {
          delete this.request.requestType;
          if (data.length > 0) {
            this.returnData(req, res, resolve, reject, null, { 'exists': true });
          } else {
            this.returnData(req, res, resolve, reject, null, { 'exists': false });
          }
        }).catch((err) => {
          this.returnData(req, res, resolve, reject, null, { 'exists': false });
        });
      }

    });
  }
  /**
    * Resend activation email
    * @param  {object} req
    * @param  {object} res
    * @return  {object} Promise
    */
  reSendEmail(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      if(req.body.checkBounce){
        const client = new NeverBounce({ apiKey: process.env.EMAIL_VALIDATION_API_KEY });
        
        client.single.check(req.body.email).then(
          async result => {
            if (result.getResult() == 'valid') {
              const customError = new Error('ValidationError');
              customError.name = 'ValidationError';
              customError.errors = [{
                'field': 'email',
                'path': 'email',
                'message': 'VALID',
              }];
              ResponseModule.respError(req, res, customError);   
            }else{
              const customError = new Error('ValidationError');
              customError.name = 'ValidationError';
              customError.errors = [{
                'field': 'email',
                'path': 'email',
                'message': 'INVALIDEMAIL',
              }];
              ResponseModule.respError(req, res, customError);   
              }})
  

      }else{
        let whereCondition = { email: this.request.body.email };
        if (this.request.headers.merchantid) {
          whereCondition = { ...whereCondition, merchantId: this.request.headers.merchantid }
        }
  
        const merchantInviteUserData = await MerchantInviteUsers.findOne({
          where: { ...whereCondition }
        });
        if (merchantInviteUserData) {
          const stringToEncrypt = merchantInviteUserData.email + '#' + merchantInviteUserData.merchantId + "#" + new Date().getTime();
          const encrypt = this.encrypt(stringToEncrypt);
          await MerchantInviteUsers.update({ verificationToken: encrypt }, { where: { merchantId: merchantInviteUserData.merchantId, email: this.request.body.email } })
          // const emailData = {};
          // emailData.name = "1 - Activate Osmos account";
          // emailData.user = {};
          // emailData.user.email = merchantInviteUserData.email;
          // emailData.properties = {};
          // emailData.properties.loginURL = AppConstant.FRONTURL + "auth/create-password?u=" + encrypt;
          // emailData.properties.person = {};
          // emailData.properties.person.email = merchantInviteUserData.email;
          // emailData.properties.person.firstName = merchantInviteUserData.fname + ' ' + merchantInviteUserData.lname;
          const emailData = {};
          emailData.template = this.request?.body?.user_language =='es'? "1 - Activar Cuenta Osmos":"1 - Activate Osmos account";
          emailData.to = merchantInviteUserData.email;
          emailData.templateProperties = {};
          emailData.templateProperties.person = {};
          emailData.templateProperties.person.email = merchantInviteUserData.email;
          emailData.templateProperties.person.firstName = merchantInviteUserData.fname ? merchantInviteUserData.fname : '' + ' ' + merchantInviteUserData.lname ? merchantInviteUserData.lname : '';
          emailData.templateProperties.loginURL = process.env.NODE_ENV == "production"?process.env.PRODUCTION_URL + "auth/create-password?u=" + encrypt:AppConstant.FRONTURL + "auth/create-password?u=" + encrypt;
          this.sendEmail(emailData);
          ResponseModule.respSuccess(req, res, 1);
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
  
      }
    });
  }
  /**
    * Active Invited User
    * @param  {object} req
    * @param  {object} res
    * @return  {object} Promise
    */
 async activeInvitedUser(req, res) {
    return new Promise(async (resolve, reject) => {
try{
  this.request = req;
  this.response = res;
  const MerchantInviteUserData = await MerchantInviteUsers.findOne({
    where: {
      verificationToken: this.request.body.u.replace(/ /g, '+')
    }
  });
  if (MerchantInviteUserData) {
    if (this.request.body.password) {
      bcrypt.genSalt(10, (err, salt) => {
        bcrypt.hash(this.request.body.password, salt, async (err, hash) => {

          if (MerchantInviteUserData.additionalData != '' && MerchantInviteUserData.additionalData != null) {
            const additionalData = JSON.parse(MerchantInviteUserData.additionalData);
            additionalData.password = hash
            additionalData.status = 1;
            this.request.body = additionalData;
            this.request.body.email = MerchantInviteUserData.email;
            this.request.body.merchant_user_details.merchant_id = MerchantInviteUserData.merchantId;
            this.request.body.referral = MerchantInviteUserData.referral;

            //this.request.body.include = ['merchant_user_details', 'merchant_user_contact_numbers', 'merchant_team_users', 'merchant_users_permissions'];
            MerchantUser.hasMany(MerchantUserRelation);
            MerchantUser.hasMany(MerchantTeamUsers);

            if (this.request.body.merchant_user_details.hiring_date == '') {
              delete this.request.body.merchant_user_details.hiring_date;
            }

            const merchantUserData = await MerchantUser.create(this.request.body, {
              include: ['merchant_user_details', 'merchant_user_contact_numbers', 'merchant_team_users', 'merchant_users_permissions']
            });

            // update id in merchant user detail 
            {
              let merchantDetail = await MerchantUserDetails.findOne({ where: { merchant_id: MerchantInviteUserData.merchantId, manual_inc_id: { [Op.Op.ne]: null } }, order: [['id', 'DESC']] })

              if (merchantDetail == null) {
                let query = 1;
              } else {
                let query = merchantDetail.manual_inc_id + 1;
              }
              await MerchantUserDetails.update({ manual_inc_id: query },
                { where: { merchant_id: MerchantInviteUserData.merchantId, user_id: merchantUserData.id } }
              );

            }

            let coupon;
            let countCodeAppliedData;
            let merchantCouponCode = await this.findMerchantCouponById({merchant_id: MerchantInviteUserData.merchantId}, false);
            if(merchantCouponCode) {
              coupon = await this.findCouponById({id: merchantCouponCode.coupon_id});
            }
            const merchantUserRelationAllData = await MerchantUserRelation.findAll({where: {merchantId: MerchantInviteUserData.merchantId}});
            let merchantCount = 1;
            //check if user limit the coupon limit and super admin
            for(let i = 0; i < merchantUserRelationAllData.length; i++) {
              if(coupon && coupon.users) {
                countCodeAppliedData = '';
                if(merchantCount <= coupon.users) {
                  countCodeAppliedData = coupon ? coupon.stripe_coupon_id : '';
                }
              }
              merchantCount++;
            }
            console.log(countCodeAppliedData);
            console.log(merchantCouponCode);
            console.log(merchantUserRelationAllData.length);
            if(MerchantInviteUserData.merchantId) {
              await MerchantUserRelation.create({ merchantUserId: merchantUserData.id, merchantId: MerchantInviteUserData.merchantId, merchantRoleId: MerchantInviteUserData.roleId });
            }
            
            await this.addMerchantSubscription(MerchantInviteUserData.merchantId, MerchantInviteUserData, merchantUserData.id, '', countCodeAppliedData);

            //Updating status to 1 as user converted 
            const existaddresses = await MerchantUserMainAddress.findOne({ where: { merchant_invite_user_id: MerchantInviteUserData.id, status: 5 } });

            if (existaddresses) {
              await MerchantUserMainAddress.update({ merchantUserId: merchantUserData.id, status: 1, merchant_invite_user_id: 0 }, { where: { merchant_invite_user_id: MerchantInviteUserData.id, status: 5 } });
            }
            // ResponseModule.respSuccess(req, res, MerchantInviteUserData.email);
          } else {
            const merchantRole = await MerchantRole.findOne({ where: { name: 'Superadmin', merchantId: 0 } });
            let role_id = null;
            if (MerchantInviteUserData.roleId) {
              role_id = MerchantInviteUserData.roleId;
            } 
            else if (merchantRole?.id) {
             role_id = merchantRole.id
            }
            let langId
            if (MerchantInviteUserData?.user_language) {
              langId = (await Language.findOne({ where: {locale: MerchantInviteUserData?.user_language} }))?.id || 1
            }
            const MerchantUserData = await MerchantUser.create({
              // 'roleId': MerchantInviteUserData.roleId,
              'username': MerchantInviteUserData.email,
              'email': MerchantInviteUserData.email,
              'fname': MerchantInviteUserData.fname,
              'lname': MerchantInviteUserData.lname,
              'password': hash,
              'languageId':langId,
              'roleId':role_id,
              'superadmin': MerchantInviteUserData.roleId ? 0 : 1,
              'businessName': MerchantInviteUserData.businessName,
              'coupon': MerchantInviteUserData.coupon,
              'referral': MerchantInviteUserData.referral,
              'status': 1,
              'merchant_id':MerchantInviteUserData.merchantId || null
            })

            if(!MerchantInviteUserData.merchantId) {
              await this.addPeopleToEncharge({
                "user": {
                  "Language": langId,
                  "userId": 'Invite-' + MerchantUserData.email,
                  "Active": 'true',
                },       
              });
            }
            
            const existaddresses = await MerchantUserMainAddress.findOne({ where: { merchant_invite_user_id: MerchantInviteUserData.id, status: 5 } });
            if (existaddresses) {
              await MerchantUserMainAddress.update({ merchantUserId: MerchantUserData.id, status: 1, merchant_invite_user_id: 0 }, { where: { merchant_invite_user_id: MerchantInviteUserData.id, status: 5 } });
            }
            if(MerchantInviteUserData.merchantId) {
              const merRelData = await MerchantUserRelation.create({
                merchantUserId: MerchantUserData.id,
                merchantId: MerchantInviteUserData.merchantId,
                merchantRoleId: role_id,
                superadmin: MerchantInviteUserData.roleId ? 0 : 1
              });
              await this.addPeopleToEncharge({
                "type": "alias",
                "previousUserId": 'Invite-' + MerchantInviteUserData.merchantId + '-' + MerchantUserData.email,
                "user": {
                  "previousUserId": 'Invite-' + MerchantInviteUserData.merchantId + '-' + MerchantUserData.email,
                  "userId": MerchantInviteUserData.merchantId + '-' + MerchantUserData.id,
                },
              });
              const merchantRoles = await MerchantRole.findOne({where: {id: role_id}});
                 
              const include = [
                // { model: MerchantUser, include: { model: MerchantRole, as: 'merchant_roles_cd'} },
                { model: MerchantDetails, include: [TimeZone, Country] },
                { model: MerchantContact },        
                { model: Industry },        
                { model: PlanPrice, include: Plan }
              ];
              const merchantInfo = await Merchant.findOne({where: {id: MerchantInviteUserData.merchantId}, include : include});
              
              await this.addPeopleToEncharge({
                "user": {
                  "userId": MerchantInviteUserData.merchantId + '-' + MerchantUserData.id,
                  "FirstLoginAt": moment().format(),
                  "Role": merchantRoles?.name,
                  // "Language": langId,
                  "Active": 'true',
                  "UseQuotes": merchantInfo?.merchant_details ? this.arrQuoteSize[merchantInfo?.merchant_details[0]?.quotes_per_month] : '',
                  "Manageleads": merchantInfo?.merchant_details ? this.arrLeadSize[merchantInfo?.merchant_details[0]?.contacts_per_month] : '',
                  "Teamsize": merchantInfo?.merchant_details ? this.arrTeamSize[merchantInfo?.merchant_details[0]?.team_size] : '',
                },
              });

              let coupon;
              let countCodeAppliedData;    
              let merchantCouponCode;          
              if(MerchantInviteUserData.coupon){
                coupon = await this.findCouponById({coupon_code: MerchantInviteUserData.coupon});
                countCodeAppliedData = coupon ? coupon.stripe_coupon_id : '';
              } else {
                merchantCouponCode = await this.findMerchantCouponById({merchant_id: MerchantInviteUserData.merchantId}, false);                    
                if(merchantCouponCode) {
                  coupon = await this.findCouponById({id: merchantCouponCode.coupon_id});
                }
              }              
              const merchantUserRelationAllData = await MerchantUserRelation.findAll({where: {merchantId: MerchantInviteUserData.merchantId}});
              let superAdminUserId;
              let merchantCount = 1;

              //check if user limit the coupon limit and super admin
              for(let i = 0; i < merchantUserRelationAllData.length; i++) {
                if(merchantUserRelationAllData[i].superadmin == '1') {
                  superAdminUserId = merchantUserRelationAllData[i].merchantUserId;
                }
                if(coupon && coupon.users) {
                  countCodeAppliedData = '';
                  if(merchantCount <= coupon.users) {
                    countCodeAppliedData = coupon ? coupon.stripe_coupon_id : '';
                  }
                }
                merchantCount++;
              }	

              console.log(countCodeAppliedData);
              console.log(merchantCouponCode);
              console.log(merchantUserRelationAllData.length);

              await this.addMerchantSubscription(MerchantInviteUserData.merchantId, MerchantInviteUserData,  MerchantUserData.id, '', countCodeAppliedData);

              await this.addPeopleToEncharge({
                "user": {
                  "userId": MerchantInviteUserData.merchantId + '-' + superAdminUserId,
                  "InvitedUsers": merchantUserRelationAllData?.length,
                },
              });
            } else {
              await this.addMerchantSubscription(MerchantInviteUserData.merchantId, MerchantInviteUserData, MerchantUserData.id);
            }
          }

          await MerchantInviteUserData.destroy({ where: { id: MerchantInviteUserData.id } });
          ResponseModule.respSuccess(req, res, MerchantInviteUserData.email);
        });
      });
    } else if (this.request.body.check) {
      const merchantUser = await MerchantUser.findOne({ where: { email: MerchantInviteUserData.email, deleted_at: null } });
      const merchantRole = await MerchantRole.findOne({ where: { name: 'Superadmin', merchantId: 0 } });
      let role_id = null;
      if (MerchantInviteUserData.roleId) {
        role_id = MerchantInviteUserData.roleId;
      } 
      else if (merchantRole?.id) {
        role_id = merchantRole.id
      }
      if (merchantUser) {
        await MerchantUserRelation.create({
          merchantUserId: merchantUser.id,
          merchantId: MerchantInviteUserData.merchantId,
          merchantRoleId: role_id,
          superadmin: MerchantInviteUserData.roleId ? 0 : 1
        });

        let coupon;
        let countCodeAppliedData;
        const merchantCouponCode = await this.findMerchantCouponById({merchant_id: MerchantInviteUserData.merchantId}, false);  
        console.log(merchantCouponCode);                  
        if(merchantCouponCode) {
          coupon = await this.findCouponById({id: merchantCouponCode.coupon_id});
        }
        
        const merchantUserRelationAllData = await MerchantUserRelation.findAll({where: {merchantId: MerchantInviteUserData.merchantId}});
        let merchantCount = 1;
        
        //check if user limit the coupon limit and super admin
        for(let i = 0; i < merchantUserRelationAllData.length; i++) {
          if(coupon && coupon.users) {
            countCodeAppliedData = '';
            if(merchantCount <= coupon.users) {
              countCodeAppliedData = coupon ? coupon.stripe_coupon_id : '';
            }
          }
          merchantCount++;
        }	
        console.log('-----------------------------xxxx 111-----------------------------------');
        console.log(countCodeAppliedData);
        console.log(merchantCouponCode);
        console.log(merchantUserRelationAllData.length);
        console.log('---------------------------- xxxx 111------------------------------------');

        await this.addMerchantSubscription(MerchantInviteUserData.merchantId, MerchantInviteUserData, merchantUser.id,'', countCodeAppliedData);
        await MerchantInviteUserData.destroy({ where: { id: MerchantInviteUserData.id } });
        ResponseModule.respSuccess(req, res, { 'email': MerchantInviteUserData.email, 'redirect': true });
      } else {
        ResponseModule.respSuccess(req, res, MerchantInviteUserData.email,MerchantInviteUserData.user_language);
      }
    }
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
}catch(error){
  console.log(error)
}
     
    });
  }

  async addMerchantSubscription(merchantId, MerchantInviteUserData, userId, stripeSubscriptionId = '', coupon = '', newRecord = false, selectedPlan = '') {
    if (merchantId) {
      const merchantData = await Merchant.findOne({ include: [PlanPrice], where: { id: merchantId } });
      if (merchantData) {
        if (merchantData.stripeSubscriptionId || newRecord) {
          const stripePriceId = selectedPlan ? selectedPlan.stripePriceId : merchantData.plan_price.stripePriceId;
          const planPriceId = selectedPlan ? selectedPlan.id : merchantData.plan_price.id;
          // retired subscription to get make all the subscription on the same day
          const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
          let stripeObject = {
            customer: merchantData.stripeCustomerId,
            items: [
              { price: stripePriceId },
            ],
            description: MerchantInviteUserData.fname + ' ' + MerchantInviteUserData.lname + ' - ' + MerchantInviteUserData.email + ' (' + merchantId + ') Plan'
          };
          console.log('--------------------------------');
          console.log(stripeObject);
          console.log('--------------------------------');
          stripeObject = await this.getPlanEndAndTrialDate(merchantData, stripeObject, newRecord);

          if (coupon) {
            stripeObject.coupon = coupon;
          }
          const subscriptions = await stripe.subscriptions.create(stripeObject);
          if (stripeSubscriptionId) {
            await stripe.subscriptions.del(stripeSubscriptionId);
            // await stripe.subscriptions.update(stripeSubscriptionId, {cancel_at_period_end: true});
          }
          await MerchantUserRelation.update({ 'stripeSubscriptionId': subscriptions.id }, { where: { 'merchant_id': merchantId, 'user_id': userId } })
          await Merchant.update({ 'planPriceId': planPriceId, 'stripeSubscriptionId': subscriptions.id, 'coupon': '' }, { where: { id: merchantId } })
        }
      }
    }
  }

  async getPlanEndAndTrialDate(merchantData, stripeObject, newRecord, type = '') {
    let stripeCurrentSubscription;
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    // if(merchantData.trial_end_date) {
    const trialEndDateTime = new Date(merchantData.trial_end_date).getTime();
    const todaysTime = new Date().getTime();
    if (trialEndDateTime > todaysTime && type != 'addon') {
      stripeObject.trial_end = moment(new Date(merchantData.trial_end_date)).unix();
    }
    // }

    if (merchantData.stripeSubscriptionId) {
      stripeCurrentSubscription = await stripe.subscriptions.retrieve(merchantData.stripeSubscriptionId);
      const billingCycleAnchor = stripeCurrentSubscription.billing_cycle_anchor * 1000;
      const currentSubscriptionFormatted = moment(new Date(billingCycleAnchor)).format('YYYY-MM-DD');
      const today = moment(new Date()).format('YYYY-MM-DD');
      if (currentSubscriptionFormatted != today && todaysTime > trialEndDateTime) {
        const monthDifference = this.monthDiff(new Date(currentSubscriptionFormatted), new Date());
        if (!newRecord) {
          if (currentSubscriptionFormatted > today) {
            stripeObject.billing_cycle_anchor = stripeCurrentSubscription.billing_cycle_anchor;
          } else {
            stripeObject.billing_cycle_anchor = moment(new Date(billingCycleAnchor)).add(monthDifference, 'months').unix();
            const newSubscriptionData = moment(new Date(stripeObject.billing_cycle_anchor * 1000)).format('YYYY-MM-DD');
            if(newSubscriptionData < today) {
              stripeObject.billing_cycle_anchor = moment(new Date(billingCycleAnchor)).add(monthDifference + 1, 'months').unix();
            }
          }
        }
      }
    }
    return stripeObject;
  }

  monthDiff(d1, d2) {
    let months;
    months = (d2.getFullYear() - d1.getFullYear()) * 12;
    months -= d1.getMonth();
    months += d2.getMonth();
    return months <= 0 ? 1 : months;
  }

  /**
   * Active Invited User
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */

  getMerchantDetails(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      Merchant.belongsToMany(MerchantUser, { through: MerchantUserRelation });
      this.request.body.include = [
        { model: MerchantDetails },
        { model: MerchantDetails, attributes: ['address_formate', 'phone_number_formate', 'starting_day'], }
      ];
      this.request.body.nest = true;
      this.request.body.raw = false;
      this.request.requestType = 'return';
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
   * Customer Stripe Cards
   * @param stripeCustomerId   
   */
  async getCustomerStripeCards(stripeCustomerId) {
    const cards = await this.stripe.customers.listSources(
      stripeCustomerId,
      { object: 'card', limit: 20 }
    );
    const currentDate = new Date();

    let activeCards = [];
    for(let i = 0; i < cards?.data?.length; i++) {
      console.log(cards.data[i]);
      if(cards?.data[i].exp_year > currentDate.getFullYear()) {
        activeCards.push(cards?.data[i]);
      } else if(cards?.data[i].exp_month >= currentDate.getMonth() && cards?.data[i].exp_year >= currentDate.getFullYear()) {
        activeCards.push(cards?.data[i]);
      }
    }    
    return activeCards;    
  }

  async couponVerify(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      if (this.request.body.coupon_code != '' && this.request.body.coupon_code) {
        let couponData = await Coupon.findOne({ where: { coupon_code: this.request.body.coupon_code} });
        const usedCouponCount = couponData?.used_qty;
        let errorMessage = MessageModule.required('INVALIDCOUPONCODE', 'COMMON', '', '');
        const today = moment(new Date()).format('YYYY-MM-DD');
        let validCoupon = true;
          if (!couponData) {
            validCoupon = false;
          } else {
            if (usedCouponCount >= couponData.quantity) {
              validCoupon = false;
              errorMessage = MessageModule.required('COUPONUSED', 'COMMON', '', '');
            }
            if (couponData.start_date && couponData.start_date > today) {
              validCoupon = false;
              errorMessage = MessageModule.required('COUPONNOTACTIVATEYET', 'COMMON', '', '');
            }
            if (couponData.end_date && couponData.end_date < today) {
              validCoupon = false;
              errorMessage = MessageModule.required('COUPONEXPIRED', 'COMMON', '', '');
            }
        }
        if (validCoupon) {
          const data = {
            coupon_valid: true,
            message:"coupon verified"
          }
          ResponseModule.respSuccess(req, res, data);
        }
        else {
          const customError = new Error('ValidationError');
              customError.name = 'ValidationError';
              customError.errors = [{
                'field': 'coupon',
                'path': 'coupon',
                'message': errorMessage,
              }];
              ResponseModule.respError(req, res, customError);
        }
      }
    });
      
  }
}
