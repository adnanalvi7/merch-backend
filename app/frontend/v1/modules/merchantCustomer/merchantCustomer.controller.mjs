'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import { AppConstant } from '../../common/utilities/app.constants.mjs';
import { MerchantCustomer } from './merchantCustomer.model.mjs';
import { Merchant } from '../merchant/merchant.model.mjs';
import { MerchantCustomerRelation } from './merchantCustomerRelation.model.mjs';
import { MerchantOrganization } from '../merchantOrganization/merchantOrganization.model.mjs';
import { MerchantCustomerTags } from './merchantCustomerTags.model.mjs';
import { MerchantCustomerMainAddress } from './merchantCustomerMainAddress.model.mjs';
import { MerchantCustomerContacts } from './merchantCustomerContacts.model.mjs';
import { MerchantCustomerEmails } from './merchantCustomerEmails.model.mjs';
import { MerchantCustomerSocialLinks } from './merchantCustomerSocialLinks.model.mjs';
import { MerchantCustomerSocialInfos } from './MerchantCustomerSocialInfos.model.mjs';
import { Country } from '../country/country.model.mjs';
import { Language } from '../language/language.model.mjs';
import { MerchantRole } from '../merchantRole/merchantRole.model.mjs';
import { FormContacts } from '../formContacts/formContacts.model.mjs';
import { ClientTypes } from '../clientTypes/clientTypes.model.mjs';
import { Prices } from '../prices/prices.model.mjs';
import { CustomerCustomFieldDatas } from './customerCustomFieldData.model.mjs';
import { MerchantCustomerLeads } from '../merchantCustomerLead/merchantCustomerLead.model.mjs';
import Op from 'sequelize';
import { MerchantUser } from '../merchantUser/merchantUser.model.mjs';
import { State } from '../state/state.model.mjs';
import * as ResponseModule from '../../common/services/response.mjs';
import Sequelize from 'sequelize';
import QueryTypes from 'sequelize';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import { MerchantOrganizationMembers } from '../merchantOrganization/merchantOrganizationMembers.model.mjs';
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { PlanPrice } from '../plan/planprice.model.mjs';
import { Plan } from '../plan/plan.model.mjs';
import Stripe from 'stripe';
import Bull from "bull";
import { MerchantOrganizationRelation } from '../merchantOrganization/merchantOrganizationRelation.model.mjs'
import { MerchantOrganizationMainAddress } from '../merchantOrganization/merchantOrganizationMainAddress.model.mjs';
import { merchantOrganizationEmails } from '../merchantOrganization/merchantOrganizationEmails.model.mjs';
import { MerchantOrganizationContacts } from '../merchantOrganization/merchantOrganizationContacts.model.mjs';
import { MerchantLeadDeals } from '../merchantCustomerLead/merchantLeadDeal.mjs';
import { Triggers } from '../automation/triggers.model.mjs';
import { AutomationProcess } from '../automation/automationProcess.model.mjs';
import { Task } from '../task/task.model.mjs';
import { TaskUser } from '../task/task_user.model.mjs';
import { TaskType } from '../taskType/tasktype.model.mjs';
import { MailTemplate } from '../user/email-templates.model.mjs';
import { AutomationsLog } from '../automation/automation_log.mjs';
import { sendEmail } from './emailConfig.js';
import { AutomationUserRelation } from '../automation/automation_user_relation.model.mjs';
import { MerchantUserDetails } from '../merchantUser/merchantUserDetails.model.mjs';
import { MerchantDetails } from '../merchant/merchantDetails.model.mjs';
import { MerchantContact } from '../merchant/merchantContacts.model.mjs';
import { MerchantMailingAddress } from '../merchant/merchantMailingAddress.model.mjs';
import { MerchantUserRelation } from '../merchantUser/merchantUserRelation.model.mjs';
import { MerchantOrganizationTags } from '../merchantOrganization/merchantOrganizationTags.model.mjs';
import { MerchantLeadDealTypes } from '../merchantCustomerLead/merchantLeadDealTypes.mjs';
import { MerchantLeadDealStages } from '../merchantCustomerLead/merchantLeadDealStages.mjs';
import { MerchantLeadDealTags } from '../automation/merchant_lead_deal_tags.model.mjs';
import { Automation } from '../automation/automation.model.mjs';
import { MerchantUploadFile } from '../merchantUploadFile/merchantUploadFile.model.mjs';
import { CustomerPackageFieldDatas } from './customerPackages.model.mjs';
import { TaskCustomer } from '../task/task_customer.model.mjs';
import path from 'path';
import fs from 'fs';
import AWS from 'aws-sdk';
import { Notification } from '../notification/notification.model.mjs';
import moment from 'moment';
import { createClient } from 'redis';



/**
 * A class that can return the number 10
 */

export default class MerchantCustomerController extends Common {

  constructor() {
    super(MerchantCustomer);
    global.dirname = path.resolve();
    this.index = this.index.bind(this);
    this.view = this.view.bind(this);
    this.create = this.create.bind(this);
    this.update = this.update.bind(this);
    this.updateLanguage = this.updateLanguage.bind(this);
    this.updatePrice = this.updatePrice.bind(this);
    this.downloadCsv = this.downloadCsv.bind(this);
    this.updateRating = this.updateRating.bind(this);
    this.updateTags = this.updateTags.bind(this);
    this.updateProfilePhoto = this.updateProfilePhoto.bind(this);
    this.convertToLead = this.convertToLead.bind(this);
    this.merchantcustomerInfo = this.merchantcustomerInfo.bind(this);
    this.bulkaction = this.bulkaction.bind(this);
    this.delayEmail = this.delayEmail.bind(this);
    this.viewPath = '../app/frontend/v1/view/pages/merchantcustomer';
  }

  /**
   * Goal List
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */

  index(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      if (req.body.ddlist) {
        // req.body.attributes = ['firstname', 'lastname', 'id', 'profile_photo'];
        const merchantCustomers = await MerchantCustomerRelation.findAll({ where: { merchantId: req.headers.merchantid } });
        const merchantCustomerIds = [];
        for (let i = 0; i < merchantCustomers.length; i++) {
          merchantCustomerIds.push(merchantCustomers[i].merchantCustomerId);
        }
        req.body.where = { id: { [Op.Op.in]: merchantCustomerIds } };
        super.index(req, res).then(async (results) => {
          delete req.requestType;
          req.body.where = {};
          this.returnData(req, res, resolve, reject, null, results, { 'create': validAdd });
        }).catch((err) => {
          delete req.requestType;
          this.returnData(req, res, resolve, reject, err, []);
        });
      } else {

        const validAdd = await this.getMerchantPlanLimitaions(req.headers.merchantid , 'contacts');

        let sort = [];
        let attributes;
        if(!req.body.sortField) {
          req.body.sortField = 'created_at'
        }
        
        if (req.body.sortField == 'creatingDate') {
          req.body.sortField = "merchant_customers.created_at";
          req.body.useLiteral = true;
          sort.push(Sequelize.literal("merchant_customer.created_at " + req.body.sortOrder.toUpperCase()));
        } else if (req.body.sortField == 'lastUpdate') {
          req.body.sortField = "merchant_customers.updated_at";
          req.body.useLiteral = true;
          sort.push(Sequelize.literal("merchant_customer.updated_at " + req.body.sortOrder.toUpperCase()));
        } else if (req.body.sortField == 'clientName') {
          req.body.sortField = "IF(merchant_customers.lastname,CONCAT(merchant_customers.firstname, ' ', merchant_customers.lastname), merchant_customers.firstname)";
          req.body.useLiteral = true;
          sort.push(Sequelize.literal("merchant_customer.firstname " + req.body.sortOrder.toUpperCase()));
          sort.push(Sequelize.literal("merchant_customer.lastname " + req.body.sortOrder.toUpperCase()));
        } else if (req.body.sortField == 'organization') {
          req.body.sortField = '`merchant_organization_member.merchant_organization.name`';
          req.body.useLiteral = true;
          sort.push(Sequelize.literal('`merchant_customer->merchant_organization_member->merchant_organization`.`name` ' + req.body.sortOrder.toUpperCase()));
          // req.body.sortField = 'customer_organization_sort';
          // req.body.useLiteral = true;
          // sort.push(Sequelize.literal('`merchant_organization`.`name` ' + req.body.sortOrder.toUpperCase()));
        } else if (req.body.sortField == 'source' || req.body.sortField == 'contact') {
          req.body.sortField = 'form_contact.name';
          req.body.useLiteral = true;
          sort.push(Sequelize.literal('`merchant_customer->form_contact`.`name` ' + req.body.sortOrder.toUpperCase()));
        } else if (req.body.sortField == 'value') {
          req.body.sortField = 'form_contact.name';
          req.body.useLiteral = true;
          sort.push(Sequelize.literal('`merchant_customer->form_contact`.`name` ' + req.body.sortOrder.toUpperCase()));
        } else if(req.body.sortField == 'agent') {
          req.body.sortField = 'fname';
          req.body.subModel = 'merchantUser';
          req.body.useLiteral = true;
          sort.push(Sequelize.literal('`'+req.body.sortField + '` ' + req.body.sortOrder.toUpperCase()));
        } else if(req.body.sortField.indexOf('customField.') >= 0) {
          // customFieldQuery.push({
          //   custom_field_id: customerField[l].customerCustomFieldId, 
          //   value: { [Op.Op.like]: `%${customerField[l].value}%` }
          // })
          req.body.sortField = req.body.sortField.replace('customField.','');
          sort.push(Sequelize.literal('`'+req.body.sortField + '` ' + req.body.sortOrder.toUpperCase()));
          attributes = Sequelize.literal(`(SELECT GROUP_CONCAT(customer_custom_fields_datas.value) FROM customer_custom_fields_datas
              LEFT JOIN customer_custom_fields ON customer_custom_fields.id = customer_custom_fields_datas.custom_field_id
              WHERE
                customer_custom_fields.name = '`+req.body.sortField+`'
                AND customer_custom_fields.merchant_id = `+req.headers.merchantid+`
                AND customer_custom_fields_datas.customer_id = merchant_customer.id 
                AND customer_custom_fields_datas.deleted_at IS NULL) AS '`+req.body.sortField+`'`)
        } else {
          if(req.body.sortOrder) {
            sort.push(Sequelize.literal('`'+req.body.sortField + '` ' +  req.body.sortOrder.toUpperCase()));
          }
        }
        
        let whereData = [];
        req.body.where = {
          'is_organization': 0,
        };
        let organizationWhere = [];
        let customerTags = '';
        let customerField = [];
        let customerFieldValue = '';
        let customFieldQuery = [];
        let customerOrganiztion = [];
        req.body.sWhere = [];
        let merchantCustomerRelationWhere = [];
        if (req.body.whereFilterData) {
          whereData = req.body.whereFilterData
          if (whereData) {
            whereData.forEach((element, index) => {
              if (element.created_at !== undefined) {
                req.body.where.created_at = { [Op.Op.gt]: element.created_at };
                merchantCustomerRelationWhere.push({created_at: req.body.where.created_at});
              }
              if (element.value !== undefined) {
                let arrValue = element.value.split("-");
                req.body.where.price = {
                  [Op.Op.gte]: parseInt(arrValue[0]),
                  [Op.Op.lte]: parseInt(arrValue[1])
                };
                merchantCustomerRelationWhere.push({price: req.body.where.price});

              }
              if (element.custom_value !== undefined) {
                req.body.where.price = { [Op.Op.eq]: parseInt(element.custom_value) };
                merchantCustomerRelationWhere.push(Sequelize.literal("`merchant_customer`.`price` = '" + element.custom_value + "'"));

              }
              if (element.contact_as_lead !== undefined) {
                req.body.where.contact_as_lead = element.contact_as_lead;
                merchantCustomerRelationWhere.push(Sequelize.literal("`merchant_customer`.`contact_as_lead` = '" + element.contact_as_lead  + "'"));

              }
              if (element.organizationId !== undefined) {
                organizationWhere = element.organizationId;
                // merchantCustomerRelationWhere.push(Sequelize.literal("`merchant_organization`.`id` = '" + element.organizationId  + "'"));
                customerOrganiztion.push(element.organizationId);
              }

              if (element.tags !== undefined) {
                customerTags = element.tags;
              }

              if (element.created_by !== undefined) {
                req.body.where.agent = element.created_by;
                merchantCustomerRelationWhere.push(Sequelize.literal("`merchant_customer`.`agent` = '" + element.created_by + "'"));

              }
              if (element.formContactId !== undefined) {
                req.body.where.formContactId = element.formContactId;
                merchantCustomerRelationWhere.push(Sequelize.literal("`merchant_customer->form_contact`.`id` = '" + element.formContactId + "'"));

              }
              if (element.rating !== undefined) {
                req.body.where.rating = element.rating;
                merchantCustomerRelationWhere.push(Sequelize.literal("`merchant_customer`.`rating` = '" + element.rating + "'"));
              }
              if (element.singleDate !== undefined) {
                req.body.where.created_at = {
                  [Op.Op.and]: {
                    [Op.Op.gte]: Sequelize.literal("'" + element.singleDate + " 00:00:00'"),
                    [Op.Op.lte]: Sequelize.literal("'" + element.singleDate + " 23:59:59'")
                  }
                }
                merchantCustomerRelationWhere.push({created_at: req.body.where.created_at});

              }
              if (element.startDate !== undefined && element.endDate !== undefined) {
                req.body.where.created_at = {
                  [Op.Op.and]: {
                    [Op.Op.gte]: Sequelize.literal("'" + element.startDate + " 00:00:00'"),
                    [Op.Op.lte]: Sequelize.literal("'" + element.endDate + " 23:59:59'")
                  }
                }
                merchantCustomerRelationWhere.push({created_at: req.body.where.created_at});
              }
              if (element.lastUpdateSingleDate !== undefined) {
                req.body.where.updated_at = {
                  [Op.Op.and]: {
                    [Op.Op.gte]: Sequelize.literal("'" + element.lastUpdateSingleDate + " 00:00:00'"),
                    [Op.Op.lte]: Sequelize.literal("'" + element.lastUpdateSingleDate + " 23:59:59'")
                  }
                }
                merchantCustomerRelationWhere.push({updated_at: req.body.where.updated_at});
              }
              if (element.lastUpdateStartDate !== undefined && element.lastUpdateEndDate !== undefined) {
                req.body.where.updated_at = {
                  [Op.Op.and]: {
                    [Op.Op.gte]: Sequelize.literal("'" + element.lastUpdateStartDate + " 00:00:00'"),
                    [Op.Op.lte]: Sequelize.literal("'" + element.lastUpdateEndDate + " 23:59:59'")
                  }
                }
                merchantCustomerRelationWhere.push({updated_at: req.body.where.updated_at});
              }
              
              if (element.customField !== undefined && element.customField?.length) {
                customerField = element.customField;
                customerFieldValue = element.customFieldValue;
                for(let l = 0; l < customerField.length;l++) {
                  if(customerField[l].customerCustomFieldId) {
                    customFieldQuery.push({
                      custom_field_id: customerField[l].customerCustomFieldId, 
                      value: { [Op.Op.like]: `%${customerField[l].value}%` }
                    })                    
                  }
                }
                if(customFieldQuery) {
                  customFieldQuery = {
                      [Op.Op.or]: customFieldQuery
                  }
                }
                
              }
            });
          }
        }

        // -----------------------Filter Section---------------------------------------
        //Merchant Customer Relation
        
        MerchantCustomer.hasMany(MerchantCustomerRelation);
        // MerchantCustomer.hasMany(MerchantOrganization);
        let merchantCustomerRelationInclude = [];
        const skip = req.body.page ? (req.body.page - 1) * req.body.limit : AppConstant.SKIP;
        const limit = req.body.limit;
        merchantCustomerRelationWhere.push({ merchant_id: req.headers.merchantid });
        let merchantCustomerWhere = [];
        merchantCustomerWhere.push({deleted_at: null})
        if(req.body.search) {
          let searchMerchantCustomerOr = [];
          // searchMerchantCustomerOr.push(
          //   Sequelize.where(Sequelize.fn("concat", Sequelize.col('firstname'), Sequelize.col('lastname')), {
          //     [Op.Op.like]: '%'+req.body.search.replace(' ','')+'%'
          //   })
          // );
          searchMerchantCustomerOr.push(
            Sequelize.where(Sequelize.col('firstname'), {
              [Op.Op.like]: '%'+req.body.search.replace(' ','')+'%'
            })
          );
          searchMerchantCustomerOr.push(
            Sequelize.where(Sequelize.col('lastname'), {
              [Op.Op.like]: '%'+req.body.search.replace(' ','')+'%'
            })
          );

          searchMerchantCustomerOr.push(
            Sequelize.where(Sequelize.fn("concat", Sequelize.col('firstname'), Sequelize.col('lastname')), {
              [Op.Op.like]: '%'+req.body.search.replace(' ','')+'%'
            })
          );

          merchantCustomerWhere.push({[Op.Op.or]: searchMerchantCustomerOr});
        }
        merchantCustomerRelationInclude.push({ model: FormContacts, attributes: ['id', 'name', 'color'] });
        // merchantCustomerRelationInclude.push({ model: MerchantCustomerEmails, attributes: ['id', 'email'] });
        merchantCustomerRelationInclude.push({ model: MerchantUser, as: 'merchantUser', attributes: ['id', 'fname', 'lname', 'username'] });
        if (customerTags) {
          merchantCustomerRelationInclude.push({ model: MerchantCustomerTags, attributes: ['id', 'name'], where: { name: customerTags } });
        }
        if (customerField?.length) {
          merchantCustomerRelationInclude.push({ model: CustomerCustomFieldDatas, attributes: ['id', 'field_type_id', 'customerCustomFieldId', 'value'], where: customFieldQuery });
        }
        // if (customerOrganiztion) {
          // MerchantCustomer.hasOne(MerchantOrganizationMembers);
          // merchantCustomerRelationInclude.push({ model: MerchantOrganization, where: {id: { [Op.Op.in]: customerOrganiztion }} });
          merchantCustomerRelationInclude.push({ model: MerchantOrganizationMembers, include: [{ model: MerchantOrganization, as: "merchant_organization" }]});
        // } 
        const merchantCustomerIds = [];
        let merchantCustomers;
        if(req.body.contactId) {
          merchantCustomerIds.push(req.body.contactId)
        }  else {
          if(attributes) {
            merchantCustomers = await MerchantCustomerRelation.findAndCountAll({ 
              where: merchantCustomerRelationWhere, 
              attributes: [attributes,'merchantCustomerId'],
              include: [
                {
                  model: MerchantCustomer,
                  where: merchantCustomerWhere,
                  include: merchantCustomerRelationInclude,
                }
              ],
              // order: [['created_at', 'DESC']], // Sort by created_at in descending order
              order: sort,
              limit: limit, 
              offset: skip
            });
          } else {
            merchantCustomers = await MerchantCustomerRelation.findAndCountAll({ 
              where: merchantCustomerRelationWhere,
              include: [
                {
                  model: MerchantCustomer,
                  where: merchantCustomerWhere,
                  include: merchantCustomerRelationInclude,
                }
              ],
              // order: [['created_at', 'DESC']], // Sort by created_at in descending order
              order: sort,
              limit: limit, 
              offset: skip
            });
          }
          
          for (let i = 0; i < merchantCustomers.rows?.length; i++) {
            merchantCustomerIds.push(merchantCustomers.rows[i].merchant_customer.id);
          }
        }   
        req.body.where.id = { [Op.Op.in]: merchantCustomerIds };
        req.body.include = []
        // req.body.include.push({
        //   model: MerchantCustomerContacts,
        //   attributes: ['id', 'countryId', 'mobile_number', 'name', 'order'],
        //   include: [Country],
        //   order: [['order', 'asc']],
        //   // limit: 1
        // });
        // req.body.include.push({ model: MerchantCustomerSocialLinks, attributes: ['id', 'icon', 'name', 'url'] });
        // req.body.include.push({ model: MerchantCustomerSocialInfos, attributes: ['id', 'date', 'title'] });
        req.body.include.push({ model: FormContacts, attributes: ['id', 'name', 'color'] });
        req.body.include.push({ model: CustomerCustomFieldDatas, attributes: ['id', 'field_type_id', 'customerCustomFieldId', 'value'] });
        req.body.include.push({ model: MerchantOrganizationMembers, include: [{ model: MerchantOrganization, as: "merchant_organization" }] });
        req.body.include.push({ model: Prices, as: 'priceData', attributes: ['id', 'name'] });
        req.body.include.push({ model: MerchantUser, as: 'merchantUser', attributes: ['id', 'fname', 'lname', 'username'] });
        if(req.body.contactId || req.body.search || req.body.type == 'email') {
          req.body.include.push({ model: Language, attributes: ['id', 'name', 'locale'] });
          req.body.include.push({ model: ClientTypes, attributes: ['id', 'name'] });          
          req.body.include.push({
            model: MerchantCustomerMainAddress,
            order: ['id'],
            // limit: 2
          });
          req.body.include.push({ model: MerchantCustomerTags, attributes: ['id', 'name'] });          
        } 

        if (organizationWhere.length > 0) {
          req.body.sWhere.push({ name: '$merchant_organization_member.organization_id$', value: organizationWhere });
        }

        
        req.body.nest = false;
        req.body.raw = true;
        req.body.rawNest = true;
        req.requestType = 'return'; 
        req.recordCount =  req.body.contactId ? 1 : merchantCustomers.count;
        if (req.body.sortField == '`merchant_organization_member.merchant_organization.name`') { 
          req.body.groupby = [];
          req.body.groupby.push('`merchant_customers`.`id`');
        }
        if(attributes) {
          delete req.body.sortField;
          delete req.body.sortOrder;
        }
        if(req.body.type == 'email') {
          req.body.include.push({ model: CustomerCustomFieldDatas, attributes: ['id', 'field_type_id', 'customerCustomFieldId', 'value'] });
        }
        super.index(req, res).then(async (results) => {
          let arrResults = [];          
          const client = createClient({
            url: process.env.ENV_REDIS_URL
          });
        
          await client.connect();
          const value = await client.get( `${req?.headers['x-user-id']}${req?.headers['email']}${req.headers.merchantid}`);
          const merchantPermissions = JSON.parse(value)?.user?.permissions;
          if(merchantPermissions?.length > 0){
            const viewAllPermission = merchantPermissions.includes('contact_view_all_contacts')
            if(viewAllPermission == false){
              results = results.filter((items)=>items.merchantUser.id == req?.headers['x-user-id'])
            }
          }
      
          for (let i = 0; i < results.length; i++) { 
            let temp = results[i].toJSON();
                       const customerNumberData =  await MerchantCustomerRelation.findOne({where: {merchantCustomerId : temp.id}});
            temp.customer_number = customerNumberData.customerNumber;

 
            if(req.body.contactId || req.body.type == 'email') {
              const merchantCustomerEmails = await MerchantCustomerEmails.findAll({where: {customer_id : results[i].id}});
              temp.merchant_customer_emails = merchantCustomerEmails;

              const merchantCustomerContacts = await MerchantCustomerContacts.findAll({where: {merchantCustomerId : results[i].id}, attributes: ['id', 'countryId', 'mobile_number', 'name', 'order'], include: [Country], order: [['order', 'asc']],});
              temp.merchant_customer_contacts = merchantCustomerContacts;

              const merchantCustomerSocialLinks = await MerchantCustomerSocialLinks.findAll({where: {merchantCustomerId : results[i].id}, attributes: ['id', 'icon', 'name', 'url'] });
              temp.merchant_customer_social_links = merchantCustomerSocialLinks;

              const merchantCustomerSocialInfos = await MerchantCustomerSocialInfos.findAll({where: {merchantCustomerId : results[i].id}, attributes: ['id', 'date', 'title'] });
              temp.merchant_customer_social_infos = merchantCustomerSocialInfos; 
             
              const merchantCustomerTags = await MerchantCustomerTags.findAll({where: {merchantCustomerId : results[i].id}, attributes: ['id', 'name'] });
              temp.merchant_customer_tags = merchantCustomerTags; 
            }
            arrResults.push(temp);
          }          
          req.body.where = {};
          delete req.requestType;
          // console.log(req.body.sortField, '<<<<<<<<<<< req.body.sortField');
          // if (req.body.sortField == '`merchant_organization_member.merchant_organization.name`') {
          //   arrResults.sort(function (as, bs) {
          //     const a = as.merchant_organization_member?.merchant_organization.name || 'a';
          //     const b = bs.merchant_organization_member?.merchant_organization.name || 'a';
          //     console.log(as);
          //     console.log(b);
          //     console.log(b);
          //     if(req.body.sortOrder.toUpperCase() == 'DESC') {
          //       if (b < a) {
          //         return -1;
          //       }
          //       if (b > a) {
          //         return 1;
          //       }
          //     } else {
          //       if (a < b) {
          //         return -1;
          //       }
          //       if (a > b) {
          //         return 1;
          //       }
          //     }
          //     return 0;
          //   });
          // }
          if(attributes) {
            let arrRs = [];
            for(let n = 0;n < merchantCustomerIds.length;n++) {
              for(let k = 0;k < arrResults.length;k++) {
                if(merchantCustomerIds[n] == arrResults[k].id) {
                  arrRs.push(arrResults[k]);
                }
              }
            }
            arrResults = arrRs;
          }
          this.returnData(req, res, resolve, reject, null, arrResults, { 'create': validAdd });
        }).catch((err) => {
          delete req.requestType;
          console.log(err,'<<<<<errerrerrerrerrerr')
          this.returnData(req, res, resolve, reject, err, []);
        });
      }
    });
  }

    /** Get pending requests */
    async checkRuningQueueCount(merchantId, moduleName) {
      return await MerchantUploadFile.findAll({ where: { "merchantId": merchantId, status: "pending", module_name: moduleName } });
    }

    
    downloadAwsFile(req, res) {
      return new Promise(async (resolve, reject) => {
        window.location.href='https://osmos-v2-images.s3.us-west-2.amazonaws.com/download_queu/temp/' + req.query.path
        res.json({ "status": 200, "data": req.query.path, "message": "Your Request is in process please wait for some time." });
      })
    };

    /**
   * Download List
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */

  downloadCsv(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      const merchantId = req.body.merchant_id;
      const userId = req.body.user_id;
      const moduleName = req.body.moduleName;
      const lang = req.body.lang
      
      // let merRecord = await MerchantUploadFile.findOne({
      //   where: { "merchantId": merchantId, "status": "pending", "module_name": moduleName }
      // })

      await MerchantUploadFile.create({
        "status": "pending",
        "merchantId": merchantId,
        // "tag":  timeStampInMs + '_' + 'contactlist.csv',
        "action":'create',
        "confirm": 'true',
        "module_name": 'downloadContact',
        "merchant_user_id": userId
      })
      {
        let progressQueueCount = await this.checkRuningQueueCount(merchantId, moduleName);
        if (progressQueueCount.length) {          
          await super.runQueue(merchantId, userId, moduleName, req, res,'',lang);
        }
      }
  
     res.json({ "status": 200, "message": "Your Request is in process please wait for some time." });

    });
  }


  view(req, res) {
    return new Promise((resolve, reject) => {
      this.Modal = MerchantCustomer;
      this.request = req;
      this.response = res;
      MerchantCustomer.hasMany(MerchantCustomerRelation);
      Country.hasMany(State);
      this.request.body.include = [
        {
          model: MerchantCustomerContacts,
          attributes: ['id', 'countryId', 'mobile_number', 'name', 'order'],
          order: [['order', 'asc']],
          include: {
            model: Country,
            required: false
          },
          limit: 50
        },
        { model: MerchantCustomerTags },
        { model: MerchantCustomerSocialLinks, attributes: ['id', 'icon', 'name', 'url'] },
        {
          model: MerchantCustomerSocialInfos,
          attributes: ['id', 'date', 'title'],
          order: [['id', 'asc']],
          limit: 50
        },

        { model: MerchantCustomerRelation, attributes: ['roleId', 'merchantRoleId'] },
        { model: MerchantCustomerEmails, attributes: ['id', 'email'] },
        { model: CustomerCustomFieldDatas, attributes: ['id', 'field_type_id', 'customerCustomFieldId', 'value'] },
        { model: MerchantUser, as: 'merchantUser', attributes: ['id', 'fname', 'lname', 'username'] },
        { model: CustomerPackageFieldDatas, attributes: ['id','customer_id','title', 'description', 'url','price','package_label'] },
        { model: Language, attributes: ['id', 'name', 'locale'] },
        { model: FormContacts, attributes: ['id', 'name'] },
        ClientTypes,
        {
          model: MerchantCustomerMainAddress,
          order: [['id', 'asc']],
          limit: 50
          // include: { model: Country, include: State }
        },
        {
          model: MerchantOrganizationMembers, include: [
            {
              model: MerchantOrganization, as: 'merchant_organization', attributes: ['id', 'name', 'legal_name', 'about']
            }
          ],
          attributes: ['id'],
        },
      ]
      this.request.body.nest = true;
      this.request.body.raw = false;
      this.request.requestType = 'return';
      super.view(this.request, this.response).then(async (results) => {
        delete this.request.requestType;
        if (results.remember_date == '0000-00-00') {
          results.remember_date = null;
        }
        // const organizationCustomers = await MerchantCustomerRelation.findAll({include: MerchantCustomer, where: {organizationId: results.id}})
        // results.organization_customers = organizationCustomers;
        this.returnData(req, res, resolve, reject, null, results);
      }).catch((err) => {
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, err, []);
      });
    });
  }

  /**
   *  merchantCustomer
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  merchantcustomerInfo(req, res) {
    return new Promise((resolve, reject) => {
      this.Modal = MerchantCustomer;
      this.request = req;
      this.response = res;
      MerchantCustomer.hasMany(MerchantCustomerRelation);
      MerchantCustomer.hasMany(MerchantCustomerLeads)

      this.request.body.include = [
        {
          model: MerchantOrganizationMembers, include: [
            {
              model: MerchantOrganization, as: 'merchant_organization', attributes: ['id', 'name', 'legal_name', 'about'],
              required: true
            }
          ],
          attributes: ['id'],
        },
        {
          model: MerchantCustomerContacts,
          attributes: ['id', 'countryId', 'mobile_number', 'name'],
          order: [['order', 'asc']],
          include: {
            model: Country,
            attributes: ['id', 'name', 'phone_code']
          }
        },
        { model: MerchantCustomerTags },
        {
          model: MerchantCustomerLeads,
          include: [{
            model: MerchantLeadDeals,
            where: {
              action: 1
            },
            order: [['updated_at', 'desc']],
            limit: 1
          }]
        },
        { model: MerchantUser, as: 'merchantUser', attributes: ['id', 'fname', 'lname'] },
        { model: MerchantCustomerSocialLinks, attributes: ['id', 'icon', 'name', 'url'] },
        { model: MerchantCustomerSocialInfos, attributes: ['id', 'date', 'title'] },
        { model: MerchantCustomerEmails, attributes: ['id', 'email'] },
        { model: Language, attributes: ['id', 'name', 'locale'] },
        { model: Prices, as: 'priceData', attributes: ['id', 'name'] },
        ClientTypes,
        {
          model: MerchantCustomerMainAddress,
          attributes: ['id', 'title', 'country', 'state', 'postal_code', 'street_name', 'house_number', 'interior_number'],
          include: {
            model: Country, as: 'CountryDetail',
            attributes: ['id', 'name', 'country_code', 'phone_code'],
          },
        },
        { model: MerchantCustomerRelation },

      ]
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
  *  merchantCustomer
  * @param  {object} req
  * @param  {object} res
  * @return  {object} Promise
  */

  create(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.requestType = 'return';
      const createdBy = this.request.body.created_by;
      this.request.body.created_by = createdBy;

      const validAdd = await this.getMerchantPlanLimitaions(this.request.headers.merchantid, 'contacts');
      
      if (req.body && req.body.data && typeof req.body.data === "string") {
        this.request.body = JSON.parse(req.body.data);
      }
      
      const merchantData = await Merchant.findOne({ include: [{ model: PlanPrice, include: Plan }], where: { id: this.request.headers.merchantid } });

      if (req.body.bulkaction && req.body.bulkaction == "mergeContact") {
        const merchantCustomerData = await MerchantCustomer.findOne({ where: { id: req.body.to } });
        await MerchantCustomer.update({ firstname: merchantCustomerData.firstname, lastname: merchantCustomerData.lastname }, { where: { id: req.body.from } });
        await MerchantCustomer.destroy({ where: { id: merchantCustomerData.id } });
        await MerchantCustomerMainAddress.update({ customerId: req.body.to }, { where: { customerId: merchantCustomerData.id } });
        await MerchantCustomerContacts.update({ customerId: req.body.to }, { where: { customerId: merchantCustomerData.id } });
        await MerchantCustomerSocialInfos.update({ customerId: req.body.to }, { where: { customerId: merchantCustomerData.id } });
        await MerchantCustomerRelation.destroy({ where: { merchantId: req.merchantId, merchantCustomerId: merchantCustomerData.id } });
        ResponseModule.respSuccess(req, res, 1);
      } else if (req.body.bulkaction && req.body.bulkaction == "assignAgent") {
        await MerchantCustomer.update({ agent: req.body.agent }, { where: { id: req.body.id } });
        let merchantCustomerLeads = await MerchantCustomerLeads.findAll({ raw: true, where: { merchantId: req.headers.merchantid, merchantCustomerId: req.body.id}})
        let leadIds = merchantCustomerLeads.map(as => as.id);
        await MerchantCustomerLeads.update({ merchantUserId: req.body.agent }, { where: { id: leadIds } });
        const contactId =  req.body.id;
        if(contactId && contactId.length > 0) {
          for(let a = 0 ; a <contactId.length ; a++) {
            this.generalAutomationFun('If contact is assigned to ...', req, 3, '', contactId[a]);
          }
        }
       
        // await Triggers.findOne({ raw: true, where: { name: 'If contact is assigned to {member}' } }).then(async (trigger) => {
        //   let automationProcessess = await AutomationProcess.findAll({ raw: true, where: { merchant_id: req.headers.merchantid, trigger_id: trigger.id, member: req.body.agent }})
        //   console.log('-------------------------------------------------------- automationProcessess');
        //   console.log(automationProcessess);          
        //   if (automationProcessess) {
        //     for (let i = 0; i < automationProcessess.length; i++) {
        //       let automationProcess = automationProcessess[i];

        //       await AutomationProcess.findAll({ raw: true, order: [['process_order', 'ASC']], where:{ automationId: automationProcess.automationId }}).then(async (processes) => {
        //         for (let i = 0; i < processes.length; i++) {
        //           let process = processes[i];

        //           await this.automationSteps(process, automationProcess, req);
        //         }
        //       })
        //     }
        //   }
        // });
        ResponseModule.respSuccess(req, res, 1);
      } else if (req.body.bulkaction && req.body.bulkaction == "convert_to_contact") {
        await MerchantCustomer.update({ is_organization: 0 }, { where: { id: req.body.id } });
        ResponseModule.respSuccess(req, res, 1);
      } else if (req.body.bulkaction && req.body.bulkaction == "convert_to_organization") {
        await this.convertToOrganization(req);
        ResponseModule.respSuccess(req, res, 1);
      } else if (req.body.bulkaction && req.body.bulkaction == "leave_organization") {
        await this.leaveOrganization(req.body.id);
        ResponseModule.respSuccess(req, res, 1);
      } else if (req.body.bulkaction && req.body.bulkaction == "convert_to_lead") {
        await this.convertMutipleContactToLead(req);
        ResponseModule.respSuccess(req, res, 1);
      } else if (req.body.bulkaction && req.body.bulkaction == "delete_contact") {
        req.body.id.forEach(async (element) => {
          await MerchantCustomer.destroy({ where: { id: element } });
          await MerchantCustomerLeads.destroy({ where: { merchantCustomerId: element } });
        });
        ResponseModule.respSuccess(req, res, 1);
      } else if (req.body.bulkaction && req.body.bulkaction == "update_contact_price_list") {
        req.body.id.forEach(async (element) => {
          await MerchantCustomer.update({ price_id: req.body.price_id }, { where: { id: element } });
        });
        ResponseModule.respSuccess(req, res, 1);
      } else if (req.body.bulkaction && req.body.bulkaction == "clone_contact") {
        const customerBodyIncludes = [
          MerchantCustomerEmails,
          CustomerCustomFieldDatas,
          MerchantCustomerRelation,
          MerchantCustomerMainAddress,
          MerchantCustomerSocialLinks,
          MerchantCustomerSocialInfos,
          MerchantCustomerContacts,
          FormContacts,
          MerchantCustomerTags,
          {
            model: MerchantOrganizationMembers,
            include: [
              {
                model: MerchantOrganization,
                as: "merchant_organization"
              }
            ]
          }
        ];
        MerchantCustomer.hasMany(MerchantCustomerRelation);
        let fetchMerchantData = await MerchantCustomer.findAll({ 
          where: {'id': req.body.ids},
          include: customerBodyIncludes
        });
        for(let i=0; i < fetchMerchantData.length; i++) {
          let merchantCustomerCloneData = fetchMerchantData[i].toJSON();
          merchantCustomerCloneData.contact_as_lead = 0;
          let merchantOrganizationId = merchantCustomerCloneData.merchant_customers_relations[0].organization_id;
          delete merchantCustomerCloneData.id;
          // delete merchantCustomerCloneData.customer_custom_fields_datas;
          delete merchantCustomerCloneData.merchant_customers_relations;
          // merchantCustomerCloneData.merchant_customers_relations[0].customer_id = null;
          merchantCustomerCloneData.lastname = merchantCustomerCloneData.lastname ? merchantCustomerCloneData.lastname + '-' + 'clone' : '-' + 'clone';

          merchantCustomerCloneData.merchant_customer_social_links.forEach(
            (element, socialIndex) => {
              delete merchantCustomerCloneData.merchant_customer_social_links[socialIndex].merchantCustomerId;
              delete merchantCustomerCloneData.merchant_customer_social_links[socialIndex].id;
              delete merchantCustomerCloneData.merchant_customer_social_links[socialIndex].created_at;
              delete merchantCustomerCloneData.merchant_customer_social_links[socialIndex].updated_at;
            }
          );

          merchantCustomerCloneData.customer_custom_fields_datas.forEach(
            (element, socialIndex) => {
              delete merchantCustomerCloneData.customer_custom_fields_datas[socialIndex].id;
              delete merchantCustomerCloneData.customer_custom_fields_datas[socialIndex].created_at;
              delete merchantCustomerCloneData.customer_custom_fields_datas[socialIndex].updated_at;
            }
          );
          merchantCustomerCloneData.merchant_customer_social_infos.forEach(
            (element, socialIndex) => {
              delete merchantCustomerCloneData.merchant_customer_social_infos[socialIndex].merchantCustomerId;
              delete merchantCustomerCloneData.merchant_customer_social_infos[socialIndex].id;
              delete merchantCustomerCloneData.merchant_customer_social_infos[socialIndex].created_at;
              delete merchantCustomerCloneData.merchant_customer_social_infos[socialIndex].updated_at;
            }
          );
          merchantCustomerCloneData.merchant_customer_emails.forEach(
            (element, socialIndex) => {
              delete merchantCustomerCloneData.merchant_customer_emails[socialIndex].merchantCustomerId;
              delete merchantCustomerCloneData.merchant_customer_emails[socialIndex].id;
              delete merchantCustomerCloneData.merchant_customer_emails[socialIndex].created_at;
              delete merchantCustomerCloneData.merchant_customer_emails[socialIndex].updated_at;
            }
          );
          merchantCustomerCloneData.merchant_customer_main_addresses.forEach(
            (element, socialIndex) => {
              delete merchantCustomerCloneData.merchant_customer_main_addresses[socialIndex].merchantCustomerId;
              delete merchantCustomerCloneData.merchant_customer_main_addresses[socialIndex].id;
              delete merchantCustomerCloneData.merchant_customer_main_addresses[socialIndex].created_at;
              delete merchantCustomerCloneData.merchant_customer_main_addresses[socialIndex].updated_at;
            }
          );
          merchantCustomerCloneData.merchant_customer_contacts.forEach(
            (element, socialIndex) => {
              delete merchantCustomerCloneData.merchant_customer_contacts[socialIndex].id;
            }
          );
          if(merchantCustomerCloneData.merchant_organization_member){
            delete merchantCustomerCloneData.merchant_organization_member.id;
            if(merchantCustomerCloneData.merchant_organization_member.merchant_organization){
            delete merchantCustomerCloneData.merchant_organization_member.merchant_organization.id;
            }
          }

          delete merchantCustomerCloneData.created_at;
          delete merchantCustomerCloneData.updated_at;
          this.request.body = merchantCustomerCloneData;
          this.request.body.include = customerBodyIncludes;
          super.create(this.request, this.response).then(async (results) => {
            const customerMaxNumber = await sequelizeCon.query("SELECT COUNT(id) as customer_number FROM `merchant_customers_relations` WHERE merchant_id = " + this.request.headers.merchantid, {
              type: QueryTypes.SELECT,
              plain: false,
              raw: false,
            });
            console.log(customerMaxNumber,"<<<<customerMaxNumber")
            const newCustomerNumber = Number(customerMaxNumber[0][0].customer_number) + 1;
            let merchant_customers_relations = {
              customerNumber: newCustomerNumber,
              merchantCustomerId: results.id,
              merchantOrganizationId: merchantOrganizationId,
              merchantId: merchantData.id
            };
            await MerchantCustomerRelation.create(merchant_customers_relations);
            delete this.request.requestType;
            await this.addAndRemoveCustomer(this.request, this.response, results.id);
            if (merchantData.plan_price.plan.pay_as_you_go && merchantData.stripeCustomerId) {
              await this.createPayAsGoInvoice(merchantData.stripeCustomerId, merchantData.trial_end_date, 'Contact - charge for pay as you go plan - ' + results.id, this.request.headers.merchantid, 'contact');
            }
            this.generalAutomationFun('When new contact is created', req, 0, '', results.id);
          });
        }
        ResponseModule.respSuccess(req, res, 1);
      } else {
        req.body.agent = this.request.payload.id;
        if (!validAdd) {
          const customError = new Error('ValidationError');
          customError.name = 'ValidationError';
          customError.errors = [{
            'field': 'coupon',
            'path': 'coupon',
            'message': MessageModule.required('CONTACTLIMITEXCEEED', 'COMMON', '', ''),
          }];
          ResponseModule.respError(req, res, customError);
        } else {
          let continueToAdd = true;
          if (merchantData.plan_price.plan.pay_as_you_go && merchantData.stripeCustomerId) {
            continueToAdd = await this.createPayAsGoInvoice(merchantData.stripeCustomerId, merchantData.trial_end_date,'', this.request.headers.merchantid, 'contact', true);
          }        
          if(!continueToAdd) {
            const customError = new Error('ValidationError');
            customError.name = 'ValidationError';
            customError.errors = [{
              'field': 'coupon',
              'path': 'coupon',
              'message': MessageModule.required('INVOICE_PENDING_PAID', 'COMMON', '', ''),
            }];
            ResponseModule.respError(req, res, customError);
          } else {
            req.body.agent = createdBy;
            const file = this.request.files;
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

            this.Modal = MerchantCustomer;
            const customerMaxNumber = await sequelizeCon.query("SELECT COUNT(id) as customer_number FROM `merchant_customers_relations` WHERE merchant_id = " + this.request.headers.merchantid, {
              type: QueryTypes.SELECT,
              plain: false,
              raw: false,
            });

            const newCustomerNumber = parseInt(customerMaxNumber[0][0].customer_number) + 1;
            this.request.body.merchant_customers_relations[0].customerNumber = newCustomerNumber;
            MerchantCustomer.hasMany(MerchantCustomerRelation);
            this.request.body.include = [
              MerchantCustomerEmails,
              CustomerCustomFieldDatas,
              MerchantCustomerRelation,
              MerchantCustomerMainAddress,
              MerchantCustomerSocialLinks,
              MerchantCustomerSocialInfos,
              MerchantCustomerContacts,
              MerchantCustomerTags,
            ];

            super.create(this.request, this.response).then(async (results) => {
              delete this.request.requestType;
              //Deactivate/Activate associated leads
              {
                await this.activeAndDeactiveLead(this.request, this.response, results.id);
              }

              //Add/Remove customer from org (memebers)
              {
                await this.addAndRemoveCustomer(this.request, this.response, results.id);
              }

              if (this.request.body.contactId) {
                await MerchantCustomerRelation.update({ merchantOrganizationId: results.id }, { where: { 'merchantCustomerId': this.request.body.contactId, 'merchantId': this.request.headers.merchantid } });
              }
              
              if (merchantData.plan_price.plan.pay_as_you_go && merchantData.stripeCustomerId) {
                await this.createPayAsGoInvoice(merchantData.stripeCustomerId, merchantData.trial_end_date, 'Contact - charge for pay as you go plan - ' + results.id, this.request.headers.merchantid, 'contact');
              }
              
              this.generalAutomationFun('When new contact is created', req, 0, '', results.id);

              // await Triggers.findOne({ raw: true, where: { name: 'If new contact is created' } }).then(async (trigger) => {
              //   let automationProcessess = await AutomationProcess.findAll({ raw: true, where: { merchant_id: req.headers.merchantid, trigger_id: trigger.id}})
              //   console.log('-------------------------------------------------------- automationProcessess');
              //   console.log(automationProcessess);

              //   if (automationProcessess) {
              //     for (let i = 0; i < automationProcessess.length; i++) {
              //       let automationProcess = automationProcessess[i];
    
              //       await AutomationProcess.findAll({ raw: true, order: [['process_order', 'ASC']], where:{ automationId: automationProcess.automationId }}).then(async (processes) => {
              //         for (let i = 0; i < processes.length; i++) {
              //           let process = processes[i];
    
              //           await this.automationSteps(process, automationProcess, req);
              //         }
              //       })
              //     }
              //   }                
              // });
              this.returnData(req, res, resolve, reject, null, results);
            }).catch((err) => {
              delete this.request.requestType;
              this.returnData(req, res, resolve, reject, err, []);
            });
          }
        }  
      }
    });
  }

  /**
  *  merchantCustomer
  * @param  {object} req
  * @param  {object} res
  * @return  {object} Promise
  */

  update(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.requestType = 'return';

      if (req.body && req.body.data && typeof req.body.data === "string") {
        this.request.body = JSON.parse(req.body.data);
      }
      req.body.agent = this.request.payload.id;
 
      const file = this.request.files;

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
            this.request.body["profile_photo"] = fileUploadResponse[0].filename;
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
      MerchantCustomer.hasMany(MerchantCustomerRelation);
      super.update(this.request, this.response)
        .then(async (data) => {
          let id = this.request.body.id
          await MerchantCustomerEmails.destroy({ where: { customer_id: id } });
          await MerchantCustomerSocialLinks.destroy({ where: { customer_id: id } });
          await MerchantCustomerSocialInfos.destroy({ where: { customer_id: id } });
          await MerchantCustomerContacts.destroy({ where: { customer_id: id } });
          await MerchantCustomerMainAddress.destroy({ where: { customer_id: id } });
          await MerchantCustomerTags.destroy({ where: { customer_id: id } });
          await CustomerCustomFieldDatas.destroy({ where: { customer_id: id } });
          const contactId =  req.body.id;
          if(contactId && contactId.length > 0) {
            for(let a = 0 ; a <contactId.length ; a++) {
              this.generalAutomationFun('If contact is assigned to ...', req, 3, '', contactId[a]);
            }
          }
          // this.generalAutomationFun('If contact is assigned to ...',req, 3 ,req.body.agent, id);

          // await Triggers.findOne({ raw: true, where: { name: 'If contact is assigned to {member}' } }).then(async (trigger) => {
          //   let customer;
          //   await MerchantCustomer.findOne({
          //     raw: true,
          //     where: {
          //       agent: req.body.agent
          //     }
          //   }).then(async (result) => {
          //     customer = result.fname + "" + result.lname;
          //     let automationProcessess = await AutomationProcess.findAll({ raw: true, where: { merchant_id: req.headers.merchantid, trigger_id: trigger.id, member: customer }})
          //     if (automationProcessess) {
          //       for (let i = 0; i < automationProcessess.length; i++) {
          //         let automationProcess = automationProcessess[i];
  
          //         await AutomationProcess.findAll({ raw: true, order: [['process_order', 'ASC']], where:{ automationId: automationProcess.automationId }}).then(async (processes) => {
          //           for (let i = 0; i < processes.length; i++) {
          //             let process = processes[i];
  
          //             await this.automationSteps(process, automationProcess, req);
          //           }
          //         })
          //       }
          //     }
          //   })
          // })

          //Deactivate associated leads
          {
            await this.activeAndDeactiveLead(this.request, this.response, id);
          }

          //Add/Remove customer from org (memebers)
          {            
            await this.addAndRemoveCustomer(this.request, this.response, id);
          }

          if (this.request.body.merchant_customer_emails && this.request.body.merchant_customer_emails?.length) {
            let merchant_customer_emails = await this.request.body.merchant_customer_emails;
            merchant_customer_emails.forEach(element => {
              element.merchantCustomerId = id
              delete element.id
            });
            await MerchantCustomerEmails.bulkCreate(merchant_customer_emails, { returning: true });
          }
          if (this.request.body.merchant_customer_social_links && this.request.body.merchant_customer_social_links?.length) {
            let merchant_customer_social_links = await this.request.body.merchant_customer_social_links;
            merchant_customer_social_links.forEach(element => {
              element.merchantCustomerId = id
              delete element.id
            });
            await MerchantCustomerSocialLinks.bulkCreate(merchant_customer_social_links, { returning: true });
          }
          if (this.request.body.merchant_customer_social_infos && this.request.body.merchant_customer_social_infos?.length) {
            let merchant_customer_social_infos = await this.request.body.merchant_customer_social_infos;
            merchant_customer_social_infos.forEach(element => {
              element.merchantCustomerId = id
              delete element.id
            });
            await MerchantCustomerSocialInfos.bulkCreate(merchant_customer_social_infos, { returning: true });
          }
          if (this.request.body.merchant_customer_contacts && this.request.body.merchant_customer_contacts?.length ) {
            let merchant_customer_contacts = await this.request.body.merchant_customer_contacts;
            merchant_customer_contacts.forEach(element => {
              element.merchantCustomerId = id
              element.countryId = element.countryId == '' ? null : element.countryId;
              delete element.id
            });
            await MerchantCustomerContacts.bulkCreate(merchant_customer_contacts, { returning: true });
          }
          if (this.request.body.merchant_customer_main_addresses && this.request.body.merchant_customer_main_addresses?.length) {
            let merchant_customer_main_addresses = await this.request.body.merchant_customer_main_addresses;
            merchant_customer_main_addresses.forEach(element => {
              element.merchantCustomerId = id
              element.status = 1
              delete element.id
            });
            await MerchantCustomerMainAddress.bulkCreate(merchant_customer_main_addresses, { returning: true });
          }
          if (this.request.body.merchant_customer_tags && this.request.body.merchant_customer_tags?.length) {
            let merchant_customer_tags = await this.request.body.merchant_customer_tags;
            merchant_customer_tags.forEach(element => {
              element.merchantCustomerId = id
              delete element.id
            });
            await MerchantCustomerTags.bulkCreate(merchant_customer_tags, { returning: true });
          }
          if (this.request.body.customer_custom_fields_datas && this.request.body.customer_custom_fields_datas?.length) {
            let customer_custom_fields_datas = await this.request.body.customer_custom_fields_datas;
            customer_custom_fields_datas.forEach(element => {
              element.merchantCustomerId = id
              delete element.id
            });
            await CustomerCustomFieldDatas.bulkCreate(customer_custom_fields_datas, { returning: true });
          }

          await MerchantCustomerRelation.update({ 'roleId': this.request.body.roleId }, { where: { 'customer_id': id, 'merchant_id': this.request.headers.merchantid } });

          delete this.request.requestType;
          this.returnData(req, res, resolve, reject, null, data);
        }).catch((err) => {
          this.returnData(req, res, resolve, reject, err, []);
        });

    });
  }

  /**
  *  merchantCustomer
  * @param  {object} req
  * @param  {object} res
  * @return  {object} Promise
  */

  updateProfilePhoto(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.requestType = 'return';
      this.Modal = MerchantCustomer;

      if (req.body && req.body.data && typeof req.body.data === "string") {
        this.request.body = JSON.parse(req.body.data);
      }
      const file = this.request.files;
      if (!AppConstant.S3IMAGEUPLOAD && Object.keys(file).length !== 0) {
        if (file) {
          const bucket = {
          };
          const fileUploadResponse = await super.fileUploadS3(
            file,
            bucket,
            process.env.S3BUCKETPROFILE,
            true
          );
          if (fileUploadResponse.length > 0) {
            this.request.body["profile_photo"] = fileUploadResponse[0].filename;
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
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, null, data);
      }).catch((err) => {
        this.returnData(req, res, resolve, reject, err, []);
      });

    });
  }

  /**
  *  merchantCustomer
  * @param  {object} req
  * @param  {object} res
  * @return  {object} Promise
  */

  updateLanguage(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.requestType = 'return';
      this.Modal = MerchantCustomer;
      super.update(this.request, this.response).then(async (data) => {
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, null, data);
      }).catch((err) => {
        this.returnData(req, res, resolve, reject, err, []);
      });

    });
  }

  /**
  *  merchantCustomer
  * @param  {object} req
  * @param  {object} res
  * @return  {object} Promise
  */

  updatePrice(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.requestType = 'return';
      this.Modal = MerchantCustomer;
      super.update(this.request, this.response)
        .then(async (data) => {
          delete this.request.requestType;
          this.returnData(req, res, resolve, reject, null, data);
        }).catch((err) => {
          this.returnData(req, res, resolve, reject, err, []);
        });
    });
  }

  /**
  *  merchantCustomer
  * @param  {object} req
  * @param  {object} res
  * @return  {object} Promise
  */

  updateRating(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.requestType = 'return';
      this.Modal = MerchantCustomer;
      super.update(this.request, this.response)
        .then(async (data) => {
          delete this.request.requestType;
          this.returnData(req, res, resolve, reject, null, data);
        }).catch((err) => {
          this.returnData(req, res, resolve, reject, err, []);
        });
    });
  }

  /**
  *  merchantCustomer
  * @param  {object} req
  * @param  {object} res
  * @return  {object} Promise
  */

  convertToLead(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.requestType = 'return';
      this.Modal = MerchantCustomer;
      super.update(this.request, this.response)
        .then(async (data) => {
          await MerchantCustomerLeads.create({
            'merchantCustomerId': this.request.body.id,
            'merchantId': this.request.headers.merchantid
          })
          delete this.request.requestType;
          this.returnData(req, res, resolve, reject, null, data);
        }).catch((err) => {
          this.returnData(req, res, resolve, reject, err, []);
        });
    });
  }

  /**
    *  bulkaction
    * @param  {object} req
    * @param  {object} res
    * @return  {object} Promise
    */
  bulkaction(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.requestType = 'return';
      this.Modal = MerchantCustomer;
      super.update(this.request, this.response)
        .then(async (data) => {
          await MerchantCustomerLeads.create({
            'merchantCustomerId': this.request.body.id,
            'merchantId': this.request.headers.merchantid
          })
          delete this.request.requestType;
          this.returnData(req, res, resolve, reject, null, data);
        }).catch((err) => {
          this.returnData(req, res, resolve, reject, err, []);
        });
    });
  }

  /**
  *  merchantCustomer
  * @param  {object} req
  * @param  {object} res
  * @return  {object} Promise
  */

  updateTags(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.requestType = 'return';
      super.update(this.request, this.response)
        .then(async (data) => {
          let id = this.request.body.id


          // await Triggers.findOne({ raw: true, where: { name: 'If contact tag is = {tag}'}}).then(async(trigger) => {
          //   let automationProcessess = await AutomationProcess.findAll({ raw: true, where: { merchant_id: req.headers.merchantid, trigger_id: trigger.id, }})
          //   if (automationProcessess) {
          //     for (let i = 0; i < automationProcessess.length; i++) {
          //       let automationProcess = automationProcessess[i];

          //       await AutomationProcess.findAll({ raw: true, order: [['process_order', 'ASC']], where:{ automationId: automationProcess.automationId }}).then(async (processes) => {
          //         for (let i = 0; i < processes.length; i++) {
          //           let process = processes[i];

          //           await this.automationSteps(process, automationProcess, req);
          //         }
          //       })
          //     }
          //   }
          // })
          let tags = [];
          this.request.body.merchant_customer_tags.forEach(element => {
            tags.push(element.name);
          });
          const merchantDealTags = await MerchantCustomerTags.findAll({raw: true,order:[['name','ASC']], group: ['name'], where: { merchant_id: req.headers.merchantid, name: tags},paranoid: false})

          this.generalAutomationFun('If contact tag is...', req, 4, merchantDealTags, id);


          await MerchantCustomerTags.destroy({ where: { customer_id: id } });
          if (this.request.body.merchant_customer_tags != undefined) {
            let merchant_customer_tags = this.request.body.merchant_customer_tags;
            merchant_customer_tags.forEach(element => {
              delete element.id
              element.merchantCustomerId = id;
              element.merchant_id = req.headers.merchantid;
            });
            await MerchantCustomerTags.bulkCreate(merchant_customer_tags, { returning: true });
          }
          delete this.request.requestType;
          this.returnData(req, res, resolve, reject, null, data);
        }).catch((err) => {
          this.returnData(req, res, resolve, reject, err, []);
        });
    });
  }

  /**
  *  merchantCustomer
  * @param  {object} req
  * @param  {object} res
  * @return  {object} Promise
  */

  delete(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.requestType = 'return';
      MerchantCustomer.hasMany(MerchantCustomerRelation);
      this.Modal = MerchantCustomer;
      super.delete(this.request, this.response)
        .then(async (data) => {
          let id = this.request.params.id
          await MerchantCustomerEmails.destroy({ where: { customer_id: id } });
          await MerchantCustomerSocialLinks.destroy({ where: { customer_id: id } });
          await MerchantCustomerSocialInfos.destroy({ where: { customer_id: id } });
          await MerchantCustomerContacts.destroy({ where: { customer_id: id } });
          await MerchantCustomerMainAddress.destroy({ where: { customer_id: id } });
          await MerchantCustomerTags.destroy({ where: { customer_id: id } });
          await CustomerCustomFieldDatas.destroy({ where: { customer_id: id } });
          await MerchantCustomerRelation.destroy({ where: { customer_id: id } });
          delete this.request.requestType;
          this.returnData(req, res, resolve, reject, null, data);
        }).catch((err) => {
          this.returnData(req, res, resolve, reject, err, []);
        });
    });
  }

  /**
*  merchantCustomer
* @param  {object} req
* @param  {object} res
* @return  {object} Promise
*/

  async activeAndDeactiveLead(req, res, id) {
    try {
      let sequenceNumber;
      if (req.body.contact_as_lead == 1) {
        let leadCreated = await MerchantCustomerLeads.count({ where: { merchantCustomerId: id } })
        if (leadCreated == 0) {
          let userId = req.headers['x-user-id'];
          // sequenceNumber = await MerchantCustomerLeads.count({ where: { merchant_user_id: userId } });
           sequenceNumber = await MerchantCustomerLeads.max('sequenceNumber',{ where: { merchant_id: req.headers.merchantid } });

           if(!sequenceNumber || sequenceNumber == undefined) {
            sequenceNumber = 1;
              } else {
                  sequenceNumber = Number(sequenceNumber) + (1 + i);
              }

          return await MerchantCustomerLeads.create({
            "merchantCustomerId": id,
            "sequenceNumber": sequenceNumber,
            "merchantId": req.headers.merchantid,
            "merchantUserId": userId
          }).then((res) => console.log("lead created"))
            .catch((error) => {
              console.log('Error during lead conversion: ' + error);
            });
        } else {
          await MerchantCustomerLeads.update({
            is_deactivated: false
          }, {
            where: {
              merchantCustomerId: id
            }
          })
        }
      } else {
        await MerchantCustomerLeads.update({
          is_deactivated: true
        }, {
          where: {
            merchantCustomerId: id
          }
        })
      }
    } catch (err) {
      console.log("error in active and deactive", err);
    }
  }


  async convertMutipleContactToLead(req) {
    try {
      let sequenceNumber;
      let userId = req.headers['x-user-id'];
      let merchantId = req.headers['merchantid'];
      let leadObject = [];

      let notExistRecords = await sequelizeCon.query(`SELECT merchant_customers.id FROM merchant_customers left join merchant_customer_leads on merchant_customers.id = merchant_customer_leads.merchant_customer_id where merchant_customer_leads.merchant_customer_id is null and merchant_customers.id In (:id)`, {
        type: QueryTypes.SELECT,
        replacements: { id: req.body.id },
      });

      //Get deactivated leads
      let deactivatedLeads = await sequelizeCon.query(`SELECT GROUP_CONCAT(merchant_customers.id) as custIds FROM merchant_customers left join merchant_customer_leads on merchant_customers.id = merchant_customer_leads.merchant_customer_id where merchant_customer_leads.is_deactivated = 1 and merchant_customers.id In (:id)`, {
        type: QueryTypes.SELECT,
        replacements: { id: req.body.id },
        plain: true
      });

      if (deactivatedLeads["custIds"]) {
        MerchantCustomerLeads.update({
          is_deactivated: 0
        }, {
          where: {
            merchantCustomerId: deactivatedLeads["custIds"].split(',')
          }
        })
      }

      //Mark as lead in customer table
      {
        MerchantCustomer.update({
          contact_as_lead: true
        }, {
          where: {
            id: req.body.id
          }
        })
      }
      sequenceNumber = await MerchantCustomerLeads.max('sequenceNumber',{ where: { merchant_id: merchantId } });

      if (notExistRecords[0] && notExistRecords[0].length > 0) {
        Promise.all(
          notExistRecords[0].map(async (el, i) => {
            if(!sequenceNumber || sequenceNumber == undefined) {
              sequenceNumber = 1;
          } else {
              sequenceNumber = Number(sequenceNumber) + (1 + i);
          }


            leadObject.push({
              "merchantCustomerId": el.id,
              "sequenceNumber": sequenceNumber,
              merchantId,
              "merchantUserId": userId
            })
            console.log(leadObject,'<<<leadObject')
            // return true;
          })
          
        ).then(async () => {
          return sequelizeCon.transaction(async (t) => {
            await MerchantCustomerLeads.bulkCreate(leadObject)
              .catch((err) => {
                console.log('Error lead bulk creation: ' + err);
              }, { transaction: t }).then(async () => {
                MerchantCustomer.update({ contact_as_lead: 1 },
                  {
                    where: { id: req.body.id }
                  }, { transaction: t })
              });
          })
        }).catch((err) => {
          console.log('Error lead bulk creation: ' + err);
        })
      } else {
        return true;
      }
    } catch (err) {
      console.log("error in conversion contact to lead", err);
    }
  }

  async addAndRemoveCustomer(req, res, customerId) {    
    try {
      if (req.body.merchant_organizations != null) {
        await MerchantCustomerRelation.update({merchantOrganizationId: req.body.merchant_organizations[0]},{where: {customer_id: customerId}});  
      } else {
        await MerchantCustomerRelation.update({merchantOrganizationId: ''},{where: {customer_id: customerId}});  
      }
      if (req.body.merchant_organizations != null && req.body.merchant_organizations.length > 0) {
        MerchantOrganizationMembers.destroy({
          where: {
            merchantCustomerId: customerId
          },
          force: true
        }).then(async () => {
          let orgMembers = [];
          Promise.all(req.body.merchant_organizations.map(async (el) => {
            if(el && el != null) {
              orgMembers.push({
                merchantOrganizationId: el,
                merchantCustomerId: customerId
              });
            }
          })).then(() => {
            MerchantOrganizationMembers.bulkCreate(orgMembers)
          }).catch((err) => console.error(err));
        }).catch((err) => console.error(err));
      }
    } catch (err) {
      console.log("error in add remove customer", err);
    }
  }

  async convertToOrganization(req) {
    try {
      let orgConversionPayLoad = [];
      let orgNumber, newOrgNumber;

      await MerchantCustomer.findAll({
        where: {
          id: req.body.id
        },
        attributes: ['firstname'],
        include: [
          { model: MerchantCustomerEmails, attributes: ["email"] },
          { model: MerchantCustomerContacts, attributes: ["countryId", "mobile_number", "name"] },
          {
            model: MerchantCustomerMainAddress, attributes: ["title", "country", "postal_code", "street_name",
              "house_number", "default_address", "interior_number", "state", "city", "formattedAddress"]
          }
        ]
      }).then(async (res) => {
        Promise.all(res.map(async (el, index) => {
          orgNumber = await MerchantOrganizationRelation.count({ where: { merchant_id: this.request.headers.merchantid } });
          newOrgNumber = parseInt(orgNumber) + index + 1;
          let merchant_organization_emails = [];
          let merchant_organization_contacts = [];
          let merchant_organization_main_addresses = [];

          merchant_organization_emails = el["merchant_customer_emails"];
          merchant_organization_contacts = el["merchant_customer_contacts"];
          merchant_organization_main_addresses = el["merchant_customer_main_addresses"];

          orgConversionPayLoad.push({
            "name": el.firstname,
            "created_by": req.headers["x-user-id"],
            merchant_organization_relations: [{
              "org_number": newOrgNumber,
              "merchantId": req.headers.merchantid,
            }],
            merchant_organization_emails,
            merchant_organization_contacts,
            merchant_organization_main_addresses
          })

          return true;
        })
        ).then(async (re) => {
          return sequelizeCon.transaction((t) => {
            MerchantOrganization.bulkCreate(orgConversionPayLoad, {
              include: [
                MerchantOrganizationRelation,
                merchantOrganizationEmails,
                MerchantOrganizationContacts,
                MerchantOrganizationMainAddress,
              ]
            }, { transaction: t }).catch(async (e) => {
            })

            MerchantCustomer.update({ is_organization: 1 },
              {
                where: { id: req.body.id }
              }, { transaction: t })
              MerchantCustomerLeads.destroy({
                where: { merchantCustomerId: req.body.id },
              });
          })
        }).catch((err) => console.log("Error in conversion", err))
      })
    } catch (err) {
      console.log("error in convert to org", err);
    }
  }

  async leaveOrganization(ids) {
    try {
      MerchantOrganizationMembers.destroy({
        where: {
          merchantCustomerId: ids
        }
      })
    } catch (e) {
      console.log("error in convert to org", e);
    }
  }

  async generalAutomationFun(automationName, req, operator, value, contact_id) {
    let automationProcessessInitial;   
    const merchantCustomer = await MerchantCustomer.findOne({where : {id : contact_id}});
    await Triggers.findOne({ raw: true, where: { name: automationName}}).then(async(trigger) => {  
      if(!trigger || trigger == null){
        return false
      }
      if(operator == 3) {
        const customer =  await MerchantCustomer.findOne({
          raw: true,
          where: {
            agent: req.body.agent
          }
        });
        automationProcessessInitial = await AutomationProcess.findAll({ raw: true, where: { merchant_id: req.headers.merchantid, trigger_id: trigger.id, member: customer.agent, automationProcessTypeId: 1}})              
      } else if(operator == 4) {          
        if(value) {
          let tags = [];
          for(let a = 0; a < value.length; a++) {
            tags.push(value[a].id);
          }

          if(tags) {
            automationProcessessInitial = await AutomationProcess.findAll({ raw: true, where: { merchant_id: req.headers.merchantid, trigger_id: trigger.id, tag: tags, automationProcessTypeId: 1 }});            
          } 
        }
      } else {
        automationProcessessInitial = await AutomationProcess.findAll({ raw: true, where: { merchant_id: req.headers.merchantid, trigger_id: trigger.id, automationProcessTypeId: 1 }})
      }
      if (automationProcessessInitial) {
        for (let j = 0; j < automationProcessessInitial.length; j++) {
          let foundDelay = false;
          const automationDetail = await Automation.findOne({
            where: {
              id: automationProcessessInitial?.[j]?.automationId
            },
          })
          if (automationDetail.status == 1) {

            let delay = [];
            let assignMember = '';
            let automationProcessess = await AutomationProcess.findAll({ raw: true, where: { merchant_id: req.headers.merchantid, automationId: automationProcessessInitial[j].automationId }, order: [['process_order','ASC']]})
            if(automationProcessess) {
              let notificationDescription;
              let notificationNameRepalce = [];
              if(automationName == 'When new contact is created') {
                notificationDescription = ((merchantCustomer.firstname && merchantCustomer.firstname != null)  ? merchantCustomer.firstname : '')+(merchantCustomer.lastname && merchantCustomer.lastname != null ? merchantCustomer.lastname : '') +' just registered';
                notificationNameRepalce = ((merchantCustomer.firstname && merchantCustomer.firstname != null)  ? merchantCustomer.firstname : '')+(merchantCustomer.lastname && merchantCustomer.lastname != null ? merchantCustomer.lastname : '');
              }
              if(automationName == 'If contact tag is...') {
                notificationDescription = ((merchantCustomer.firstname && merchantCustomer.firstname != null)  ? merchantCustomer.firstname : '')+(merchantCustomer.lastname && merchantCustomer.lastname != null ? merchantCustomer.lastname : '') +' was tagged ' + automationProcessess[0].Tag;
                notificationNameRepalce = ((merchantCustomer.firstname && merchantCustomer.firstname != null)  ? merchantCustomer.firstname : '')+(merchantCustomer.lastname && merchantCustomer.lastname != null ? merchantCustomer.lastname : '');
              }
              if(automationName == 'If contact is assigned to ...') {
                const merchantUser = await MerchantUser.findOne({where: {id: automationProcessess[0]?.Member}});
                notificationDescription = 'Contact ' + (((merchantCustomer && merchantCustomer.firstname != null)  ? merchantCustomer.firstname : '')+ ' ' + (merchantCustomer.lastname && merchantCustomer.lastname != null ? merchantCustomer.lastname : '')) +' assigned ' + ((merchantUser.fname && merchantUser.fname != null ? (merchantUser.fname)+ ' ' + (merchantUser.lname && merchantUser.lname != null ? merchantUser.lname : '') : merchantUser.email));
                notificationNameRepalce = ((merchantCustomer && merchantCustomer.firstname != null)  ? merchantCustomer.firstname : '')+(merchantCustomer.lastname && merchantCustomer.lastname != null ? merchantCustomer.lastname : '');
              }

              for (let i = 0; i < automationProcessess.length; i++) {
                if(automationProcessess[i].id == automationProcessessInitial[j].id) { 
                  assignMember = automationProcessess[i].Member
                 }
                if(automationProcessess[i].id != automationProcessessInitial[j].id) {  
                  let process = automationProcessess[i];

                  if(foundDelay == false) {
                    if(operator == 1) {                   
                      let operatorToCheck = process.symbol == '=' ? '==' : process.symbol;
                      let condition = eval(`${value} ${operatorToCheck} ${process.value}`);
                      if (condition) {
                        await this.automationSteps(process, req , delay, contact_id, notificationNameRepalce, notificationDescription);
                      }                    
                    } else if(operator == 2) {
                      let operatorToCheck = process.symbol == '=' ? '==' : process.symbol;
                      let condition = eval(`${value} ${operatorToCheck} ${process.day}`);
                      if (condition) {
                        await this.automationSteps(process, req, delay, contact_id, notificationNameRepalce, notificationDescription);
                      }
                    }else if(operator == 3) {
                      if(req.body.agent == assignMember){
                        await this.automationSteps(process, req, delay, contact_id, notificationNameRepalce, notificationDescription);
                       }  
                     } else {
                      if(process.automationProcessTypeId == 2){
                        delay.push(process)
                      }
                      await this.automationSteps(process, req , delay, contact_id, notificationNameRepalce, notificationDescription);
                    }
                  }
                  if(process.automationProcessTypeId == 2) {
                    foundDelay = true;
                    break;
                  }    
                }
              }
            }
          }
        }
      }
    })
  }

  async automationSteps (process, req, delay, contact_id, name = null, notificationDescription = null) {   
    const automationUsers = await AutomationUserRelation.findAll({include: [MerchantUser], where: {automation_id: process.automationId}});
    let delayDate;
    let delayDay = 0;
    for (let k = 0 ; k < delay.length;  k++) {
        delayDay += Number(delay[k].delay)
        let currentDate = new Date();
        let dateObject = new Date(currentDate.setDate(currentDate.getDate() + delayDay));
        delayDate = dateObject.toISOString().slice(0, 10)
    }

    if (process.automationProcessTypeId == '2') {
      if (delayDate) {
        try {
          await AutomationsLog.create({
              merchant_id: req.headers.merchantid,
              automation_id: process.automationId,
              automation_process_type: process.automationProcessTypeId,
              process_order: process.process_order,
              contact_id: contact_id,
              automation_process_id : process.id,
              due_date: delayDate,
              user_id: req.headers['x-user-id']
          });
        } catch (err) {
          console.log(err);
        }
      }
     }
     

    if (process.automationProcessTypeId == '3') { // email     
      if (process.emailTemplateId) {
        await MailTemplate.findOne({ raw: true, where: { id: process.emailTemplateId }}).then(async (email) => {
          if(automationUsers) {
            for(let l = 0; l < automationUsers.length; l++) {
              // let mailto = JSON.parse(email.emailto);
              // let mailto = [];
              // const toEmailIds = mailto.map(entry => entry.email);                    
              const templateFormate = email.templateContent;
              const templatestring = templateFormate;
              const toEmailAddress = automationUsers[l].merchant_user ? automationUsers[l].merchant_user.email : '';
              const fromEmailAddress = JSON.parse(email.emailFrom);
              const attachments = email.attachments;
              this.sendMail(templatestring, toEmailAddress, fromEmailAddress[0], email.subject, attachments, contact_id, automationUsers[l].merchant_user, req.headers.merchantid, '').then(async () => {
                  console.log("Email sent successfully");
                //   await AutomationsLog.create({
                //     merchant_id: req.headers.merchantid,
                //     automation_id: process.automationId,
                //     automation_process_type: process.automationProcessTypeId,
                //     process_order: process.process_order,
                //     automation_process_id : process.id,
                //     contact_id: contact_id,
                //     user_id: automationUsers[i].merchant_user?.id
                // });
              });

              await Notification.create({is_read: 0, toMerchantId: req.headers.merchantid, description: 'Email - ' + email.subject + ' send to ' + name, read_by:automationUsers[l]?.merchant_user?.id, module: 'automation'});
              this.sendSocketRequest(req);
            }
          }          
        });
      }
    }
    else if (process.automationProcessTypeId == '4') { // task
      if (process.task_goals) {
        let mergeTags;
        if (automationUsers && automationUsers.length >= 1) {
           mergeTags = await this.getTagAndValues(automationUsers[0].user_id, req.headers.merchantid, contact_id);
        } else {
           mergeTags = await this.getTagAndValues(null, req.headers.merchantid, contact_id);
        }
        let createdBy = req.headers['x-user-id'];
        const today = new Date();
         const afterDays = new Date(today);
        let dueDateObject = process?.task_due_day ? new Date(afterDays.setDate(today.getDate() + Number(process?.task_due_day))) : null;
        await Task.create({
          name: await this.getReplacedText(process.task_goals, mergeTags),
          description: await this.getReplacedText(process?.task_description, mergeTags),
          type: process?.task_type,
          task_status: process?.task_status,
          due_date:  dueDateObject  ? dueDateObject.toISOString().slice(0, 10) : this.toJSONLocal(new Date()),
          priority_color: '#03c0fc',
          merchant_id: req.headers.merchantid,
          mark_as_completed: 0,
          task_or_reminder: 0,
          reminder:null,
          created_by: createdBy 
        }).then(async(data) => {
          await TaskCustomer.bulkCreate([{merchantCustomerId: contact_id , taskId : data.id}], { returning: true });
          if(automationUsers) {
            for(let l =0; l < automationUsers.length; l++) {
              let tasks_user = {
                merchantUserId: automationUsers[l]?.merchant_user?.id,
                taskId: data.id,
                created_by: createdBy,
              }
              try {
                await TaskUser.create(tasks_user);
                await Notification.create({moduleId: data.id, is_read: 0, toMerchantId: req.headers.merchantid, description: 'Task - ' + notificationDescription, read_by:automationUsers[l]?.merchant_user?.id, module: 'automation'});
              } catch (err) {
                console.log(err);
              }
            }
          }
          this.sendSocketRequest(req);
        });
      }
    }
    else if (process.automationProcessTypeId == '5') { // reminder
      const reminderSelectedDate = moment(delayDate ? delayDate : new Date()).format('YYYY-MM-DD');
      if (process.reminder_goals) {
        let mergeTags;
        if (automationUsers && automationUsers.length >= 1) {
           mergeTags = await this.getTagAndValues(automationUsers[0].user_id, req.headers.merchantid, contact_id);
        } else {
           mergeTags = await this.getTagAndValues(null, req.headers.merchantid, contact_id);
        }
        let taskType = await TaskType.findOne({ where: { merchantId: req.headers.merchantid, type_title: "Reminder" }})
        let createdBy = req.headers['x-user-id'];
        const occurrence = process?.Occurrence ? Number(process?.Occurrence) : 1;
        let parentId = '';
        for(let i = 0;i < occurrence; i++) {
          const reminderDate = new Date(reminderSelectedDate);  
          if(Number(process?.Repeat) == 2){
            reminderDate.setDate(reminderDate.getMonth() + i);
          } else if(Number(process?.Repeat) == 3){
            reminderDate.setDate(reminderDate.getDate() + (i*7));
          } else if(Number(process?.Repeat) == 4){
            reminderDate.setMonth(reminderDate.getMonth() + i); 
          }
          const dateFormated = reminderDate.toISOString().substr(0,10); 
          await Task.create({
            name: await this.getReplacedText(process.reminder_goals, mergeTags),
            type: taskType.id,
            description: await this.getReplacedText(process?.reminder_description, mergeTags),
            reminder_time:process?.ReminderTime,
            repeat_times:process?.Repeat,
            occurrence: 1,
            duration:process?.Duration,
            reminder: 1,
            reminder_date: dateFormated,
            due_date:dateFormated,
            priority_color: '#03c0fc',
            merchant_id: req.headers.merchantid,
            task_status: 0,
            mark_as_completed: 0,
            created_by: createdBy, 
            task_or_reminder: 1,
          }).then(async(data) => {
            if(i == 0){
              parentId = data.id;
            } 
            await Task.update({'parent_id': parentId}, {where: {id: data.id}});
        
            if(automationUsers) {
              await TaskCustomer.bulkCreate([{merchantCustomerId: contact_id , taskId : data.id}], { returning: true });
              for(let l =0; l < automationUsers.length; l++) {
                let tasks_user = {
                  merchantUserId: automationUsers[l]?.merchant_user?.id,
                  taskId: data.id,
                  created_by: createdBy,
                }
                await TaskUser.create(tasks_user);
                if(i == 0) {
                  await Notification.create({moduleId: data.id, is_read: 0, toMerchantId: req.headers.merchantid, description: 'Reminder - ' + notificationDescription, read_by:automationUsers[l]?.merchant_user?.id, module: 'automation'});
                }
              }
            }              
          });
        }
        this.sendSocketRequest(req);
      }
    }
  }
  async getReplacedText(templateBody, mergeTags) {
    if (templateBody) {
      for (let i = 0; i < mergeTags.length; i++) {
        if (templateBody?.match(mergeTags[i].tag)) {
          templateBody = templateBody?.split(mergeTags[i].tag).join(mergeTags[i].value);
        }
      }
    }
    return templateBody;
  }
  async getTagAndValues(userId = null, merchantId = null, contactId = null, leadId = null, leadDealId = null) {
    const merchantUsers = await MerchantUser.findOne({include: MerchantUserDetails, where: {id: userId}});
    const merchantDetails = await MerchantDetails.findOne({where: {merchantId: merchantId}});
    const merchant = await Merchant.findOne({where: {id: merchantId}});
    const merchantContact = await MerchantContact.findAll({where: {merchantId: merchantId}});
    const merchantUserRelation = await MerchantUserRelation.findOne({where: {merchantUserId: userId}});
    const merchantUserEmail = await MerchantUser.findOne({where: {id: merchantUserRelation.merchantUserId}});
    let merchant_phone;
    let merchant_address = [];
    for(let i = 0; i < merchantContact.length; i++) {
      merchant_phone = merchantContact[i].mobile_number;
    } 

    let merchantContacts;
    let merchantContactAgent;    
    let merchantOrganizations;
    let merchantOrganizationTags;
    let lead_merchant_customers_tags = [];
    let merchant_customer_country = '';
    let merchant_customer_phone;
    let merchant_customer_address;
    let merchant_organization_address;
    let merchant_organization_phone;
    let merchant_organizations_tags = [];    
    let merchantOrganizationContacts;
    let merchantOrganizationsEmails;
    let merchantOrganizationMainAddresses;
    let leadDealFormContact;
    
    if(leadId) {
      const leadDeal = await merchant_lead_deals.findOne({where: {id: leadId}});
      if(leadDeal) {
        const leadDealCustomer = await merchant_customer_leads.findOne({where: {id: leadDeal.merchant_customer_lead_id}});
        if(leadDealCustomer) {
          contactId = leadDealCustomer.merchant_customer_id;
        }
      }
    }
  
    if(contactId) {
      merchantContacts = await MerchantCustomer.findOne({include: [{
            model: MerchantCustomerContacts,
            attributes: ['id', 'countryId', 'mobile_number', 'name', 'order'],
            include: [Country],
            order: [['order', 'asc']]
          },
        ], 
        where: {id: contactId}
      });

      if(merchantContacts && merchantContacts != null) {
        try {
          leadDealFormContact = await FormContacts.findOne({where: {id : merchantContacts?.agent}});
        } catch (error) {
          console.log(error);
        }
      }
  
      const LeadmerchantCustomerAddress = await MerchantCustomerMainAddress.findAll({where: {customer_id : contactId}});
      if(merchantContacts && merchantContacts != null) {
        try {
          merchantContactAgent = await MerchantUser.findOne({ where: {id: merchantContacts?.id}});   
        } catch (error) {
          console.log(error);
        }
      }

      // const merchantUserdetails = await MerchantUserDetails.findAll({where: {user_id: merchantContacts?.id}});   
      if(merchantContacts && merchantContacts != null) {
        try {
          merchantOrganizations = await MerchantOrganizationMembers.findOne({include: {model: MerchantOrganization, include: [MerchantOrganizationContacts, merchantOrganizationEmails, MerchantOrganizationMainAddress]}, where: {merchantCustomerId: merchantContacts?.id}});
        } catch (error) {
          console.log(error);
        }
      }
      // merchantOrganizations = await MerchantOrganizationMembers.findOne({include: MerchantOrganization, where: {merchant_customer_id: merchantContacts?.id}});
      if (merchantOrganizations?.merchantOrganizationId) {
         merchantOrganizationContacts = await MerchantOrganizationContacts.findAll({where: {organization_id: merchantOrganizations?.merchantOrganizationId}});
        //  merchantOrganizationsEmails = await merchantOrganizationEmails.findAll({where: {organization_id: merchantOrganizations?.merchantOrganizationId}});
         merchantOrganizationMainAddresses = await MerchantOrganizationMainAddress.findAll({where: {organization_id: merchantOrganizations?.merchantOrganizationId}});
      }
      if(merchantOrganizations) {
        merchantOrganizationTags = await MerchantOrganizationTags.findAll({where: {organization_id: merchantOrganizations?.merchantOrganizationId}});  
      }
      const leadDealCustomerTags = await MerchantCustomerTags.findAll({where: {customer_id: contactId}});
      for(let i = 0; i < leadDealCustomerTags?.length; i++) {
        lead_merchant_customers_tags.push(leadDealCustomerTags[i].name);
      }
      for(let i = 0; i < merchantContacts?.merchantCustomerContacts?.length; i++) {   
        merchant_address.push(this.getAddess(LeadmerchantCustomerAddress[i], merchantDetails?.address_formate))   
        merchant_customer_phone = (merchantContacts?.merchantCustomerContacts[i]?.mobile_number);
      }
      for(let i = 0; i < LeadmerchantCustomerAddress?.length; i++) {
        merchant_customer_address = this.getAddess(LeadmerchantCustomerAddress[i], merchantDetails?.address_formate);      
      }   
      for(let i = 0; i < merchantOrganizationMainAddresses?.length; i++) {
        merchant_organization_address = this.getAddess(merchantOrganizationMainAddresses[i], merchantDetails?.address_formate);      
      }    
      for(let i = 0; i < merchantOrganizationContacts?.length; i++) {      
        merchant_organization_phone = (merchantOrganizationContacts[i]?.mobile_number);
      }   
      if(merchantOrganizationTags && merchantOrganizationTags.length > 0){
        for(let i = 0; i < merchantOrganizationTags?.length; i++) {
          merchant_organizations_tags.push(merchantOrganizationTags[i].name);
        }
      }   
    }

    let leadDeal;
    let leadDealType;
    let leadDealStage;
    let leadDealTags;
    let lead_tags = [];
    if(leadDealId) {
      leadDeal = await merchant_lead_deals.findOne({where: {id: leadDealId}});
      leadDealType = await merchant_lead_deal_tags.findOne({where: {id: leadDeal?.deal_type_id}});
      leadDealStage = await merchant_deal_stages.findOne({where: {id: leadDeal?.deal_stage_id}});
      leadDealTags = await merchant_lead_deal_tags.findAll({where: {id: leadDeal?.deal_stage_id}});      
      for(let i = 0; i < leadDealTags?.length; i++) {
        lead_tags.push(leadDealTags[i].name);
      }
    }

    return [
      {
        tag: '{{member.member_name}}',
        value: merchantUsers?.fname || ''
      },
      {
        tag: '{{member.member_last_name}}',
        value: merchantUsers?.lname || ''
      },
      {
        tag: '{{member.member_Email}}',
        value: merchantUsers?.email || ''
      },
      {
        tag: '{{member.member_job_title}}',
        value: merchantUsers?.merchant_user_details?.job_title || ''
      },
      {
        tag: '{{member.member_team}}',
        value: '',
      },
      {
        tag: '{{contact.firstname}}',
        value: merchantContacts?.firstname || ''
      },
      {
        tag: '{{contact.lastname}}',
        value: merchantContacts?.lastname || ''
      },
      {
        tag: '{{contact.contact_country}}',
        value: merchant_customer_country || ''
      },
      {
        tag: '{{contact.contact_tags}}',
        value: lead_merchant_customers_tags?.join(", ") || ''
      },
      {
        tag: '{{contact.contact_source_of_contact}}',
        value: leadDealFormContact?.name || ''
      },
      {
        tag: '{{contact.contact_phone}}',
        value: merchant_customer_phone || ''
      },
      {
        tag: '{{contact.contact_address}}',
        value: merchant_customer_address || ''
      },
      {
        tag: '{{contact.contact_additional_fields}}',
        value: '',
      },
      {
        tag: '{{contact.contact_assigned_member}}',
        value: merchantContactAgent?.fname + ' ' + merchantContactAgent?.lname || ''
      },
      {
        tag: '{{organization.organization_name}}',
        value: merchantOrganizations?.merchant_organization?.name || ''
      },
      {
        tag: '{{organization.organization_phone_number}}',
        value: merchant_organization_phone || ''
      },
      {
        tag: '{{organization.organization_address}}',
        value: merchant_organization_address || ''
      },
      {
        tag: '{{organization.organization_tags}}',
        value: merchant_organizations_tags?.join(", ") || ''
      },
      {
        tag: '{{workspace.workspace_business_name}}',
        value: merchant?.business_name || ''
      },
      {
        tag: '{{workspace.workspace_commercial_name}}',
        value: merchant?.commercial_name || ''
      },
      {
        tag: '{{workspace.workspace_tax_id}}',
        value: merchant?.sale_tax_id || ''
      },
      {
        tag: '{{workspace.workspace_email}}',
        value: merchantUserEmail?.email || ''
      },
      {
        tag: '{{workspace.workspace_phone_number}}',
        value: merchant_phone || ''
      },
      {
        tag: '{{workspace.workspace_address}}',
        value: merchant_address || ''
      },
      {
        tag: '{{lead.deal_title}}',
        value: leadDeal?.name || ''
      },
      {
        tag: '{{lead.deal_type}}',
        value: leadDealType?.name ? leadDealType?.name : '',
      },
      {
        tag: '{{lead.deal_stage}}',
        value: leadDealStage?.name || ''
      },
      {
        tag: '{{lead.deal_description}}',
        value: leadDeal?.description
      },
      {
        tag: '{{lead.deal_tags}}',
        value: lead_tags?.join(", ") || ''
      },
      {
        tag: '{{lead.deal_forecast_date}}',
        value: leadDeal?.forecast_date || ''
      },
      {
        tag: '{{lead.deal_value}}',
        value: leadDeal?.value || ''
      }
    ];
  }

  formatDate (date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  delayEmail(){
    return new Promise(async (resolve, reject) => {
     
      const automationLogs = await AutomationsLog.findAll({ raw: true, where: { due_date : new Date(this.toJSONLocal(new Date()))}})
      if (automationLogs.length >= 1) {
        for (let i = 0 ; i < automationLogs.length ; i++) {
          const automationUsers = await AutomationUserRelation.findAll({include: [MerchantUser], where: {automation_id: automationLogs[i].automation_id}});
          let automationProcessess = await AutomationProcess.findAll({ raw: true, where: { automationId: automationLogs[i].automation_id }})   
          const userInfo = await MerchantUser.findOne({
            where: {
              id: automationLogs[i].user_id
            }
          });
          const merchantCustomer = await MerchantCustomer.findOne({where : {id : automationLogs[i].contact_id}});
          let notificationDescription;
          let notificationNameRepalce = [];

          if (automationProcessess.length >= 1) {
            for (let j = 0 ; j < automationProcessess.length ; j++) {
              if(automationProcessess[j].trigger_title == 'new contact is created') {
                notificationDescription = ((merchantCustomer.firstname && merchantCustomer.firstname != null)  ? merchantCustomer.firstname : '')+(merchantCustomer.lastname && merchantCustomer.lastname != null ? merchantCustomer.lastname : '') +' just registered';
                notificationNameRepalce = ((merchantCustomer.firstname && merchantCustomer.firstname != null)  ? merchantCustomer.firstname : '')+(merchantCustomer.lastname && merchantCustomer.lastname != null ? merchantCustomer.lastname : '');
              }
              if(automationProcessess[j].trigger_title == 'If contact tag is...') {
                notificationDescription = ((merchantCustomer.firstname && merchantCustomer.firstname != null)  ? merchantCustomer.firstname : '')+(merchantCustomer.lastname && merchantCustomer.lastname != null ? merchantCustomer.lastname : '') +' was tagged ' + automationProcessess[0].Tag;
                notificationNameRepalce = ((merchantCustomer.firstname && merchantCustomer.firstname != null)  ? merchantCustomer.firstname : '')+(merchantCustomer.lastname && merchantCustomer.lastname != null ? merchantCustomer.lastname : '');
              }
              if(automationProcessess[j].trigger_title == 'If contact is assigned to ...') {
                const merchantUser = await MerchantUser.findOne({where: {id: automationProcessess[0]?.Member}});
                notificationDescription = 'Contact ' + (((merchantCustomer && merchantCustomer.firstname != null)  ? merchantCustomer.firstname : '')+ ' ' + (merchantCustomer.lastname && merchantCustomer.lastname != null ? merchantCustomer.lastname : '')) +' assigned ' + ((merchantUser.fname && merchantUser.fname != null ? (merchantUser.fname)+ ' ' + (merchantUser.lname && merchantUser.lname != null ? merchantUser.lname : '') : merchantUser.email));
                notificationNameRepalce = ((merchantCustomer && merchantCustomer.firstname != null)  ? merchantCustomer.firstname : '')+(merchantCustomer.lastname && merchantCustomer.lastname != null ? merchantCustomer.lastname : '');
              }
              if (automationProcessess[j].automationProcessTypeId == '3') { // email     
                if (automationProcessess[j].emailTemplateId) {
                  await MailTemplate.findOne({ raw: true, where: { id: automationProcessess[j].emailTemplateId }}).then(async (email)=> {
                    const templateFormate = email.templateContent;
                        const templatestring = templateFormate;
                        const toEmailAddress = userInfo.email ? userInfo.email : '';
                        const fromEmailAddress = JSON.parse(email.emailFrom);
                        const attachments = email.attachments;
                        this.sendMail(templatestring, toEmailAddress, fromEmailAddress[0], email.subject , attachments).then(async () => {
                            console.log("Email sent successfully");
                    });  
                  });
                }
              } else if (automationProcessess[j].automationProcessTypeId == '4') { // Task
                if (automationProcessess[j].task_goals) {
                  let mergeTags;
                  if (automationUsers && automationUsers.length >= 1) {
                     mergeTags = await this.getTagAndValues(automationUsers[0].user_id, userInfo.merchant_id, automationLogs[i].contact_id);
                  } else {
                     mergeTags = await this.getTagAndValues(null, userInfo.merchant_id, automationLogs[i].contact_id);
                  }
                  let createdBy = automationLogs[i].user_id;
                  const today = new Date();
                   const afterDays = new Date(today);
                  let dueDateObject = automationProcessess[j]?.task_due_day ? new Date(afterDays.setDate(today.getDate() + Number(automationProcessess[j]?.task_due_day))) : null;
                  await Task.create({
                    name: await this.getReplacedText(automationProcessess[j].task_goals, mergeTags),
                    description: await this.getReplacedText(automationProcessess[j]?.task_description, mergeTags),
                    type: automationProcessess[j]?.task_type,
                    task_status: automationProcessess[j]?.task_status,
                    due_date:  dueDateObject  ? dueDateObject.toISOString().slice(0, 10) : this.toJSONLocal(new Date()),
                    priority_color: '#03c0fc',
                    merchant_id: userInfo.merchant_id,
                    mark_as_completed: 0,
                    task_or_reminder: 0,
                    reminder:null,
                    created_by: createdBy 
                  }).then(async(data) => {
                    await TaskCustomer.bulkCreate([{merchantCustomerId: automationLogs[i].contact_id , taskId : data.id}], { returning: true });
                    if(automationUsers) {
                      for(let l =0; l < automationUsers.length; l++) {
                        let tasks_user = {
                          merchantUserId: automationUsers[l]?.merchant_user?.id,
                          taskId: data.id,
                          created_by: createdBy,
                        }
                        try {
                          await TaskUser.create(tasks_user);
                        } catch (err) {
                          console.log(err);
                        }
                        // await Notification.create({moduleId: data.id, is_read: 0, toMerchantId: userInfo.merchant_id, description: 'Task - ' + notificationDescription, read_by:automationUsers[l]?.merchant_user?.id, module: 'automation'});
                        // this.sendSocketRequest(req);
                      }
                    }
                  });
                }
              }else if (automationProcessess[j].automationProcessTypeId == '5') { // Reminder
                if (automationProcessess[j].reminder_goals) {
                  let mergeTags;
                  if (automationUsers && automationUsers.length >= 1) {
                     mergeTags = await this.getTagAndValues(automationUsers[0].user_id, userInfo.merchant_id, automationLogs[i].contact_id);
                  } else {
                     mergeTags = await this.getTagAndValues(null, userInfo.merchant_id, automationLogs[i].contact_id);
                  }
                  let taskType = await TaskType.findOne({ where: { merchantId: userInfo.merchant_id, type_title: "Reminder" }})
                  let createdBy = automationLogs[i].user_id;
                  const occurrence = automationProcessess[j]?.Occurrence ? Number(automationProcessess[j]?.Occurrence) : 1;
                  const reminderSelectedDate = moment(new Date()).format('YYYY-MM-DD');
                  const reminderDate = new Date(reminderSelectedDate);
                  for(let k = 0;k < occurrence; k++) {
                    if(Number(automationProcessess[j]?.Repeat) == 2){
                      reminderDate.setDate(reminderDate.getMonth() + k);
                    } else if(Number(automationProcessess[j]?.Repeat) == 3){
                      reminderDate.setDate(reminderDate.getDate() + (k*7));
                    } else if(Number(automationProcessess[j]?.Repeat) == 4){
                      reminderDate.setMonth(reminderDate.getMonth() + k); 
                    }     
                    const dateFormated = reminderDate.toISOString().substr(0,10); 

                    await Task.create({
                      name: await this.getReplacedText(automationProcessess[j].reminder_goals, mergeTags),
                      // type: taskType.id,
                      description: await this.getReplacedText(automationProcessess[j]?.reminder_description, mergeTags),
                      reminder_time:automationProcessess[j]?.ReminderTime,
                      repeat_times:automationProcessess[j]?.Repeat,
                      occurrence: 1,
                      duration:automationProcessess[j]?.Duration,
                      reminder: 1,
                      reminder_date: dateFormated,
                      due_date:dateFormated,
                      priority_color: '#03c0fc',
                      merchant_id: userInfo.merchant_id,
                      task_status: 0,
                      mark_as_completed: 0,
                      created_by: createdBy, 
                      task_or_reminder: 1
                    }).then(async(data) => {
                      if(automationUsers) {
                        await TaskCustomer.bulkCreate([{merchantCustomerId: automationLogs[i].contact_id , taskId : data.id}], { returning: true });
                        for(let l =0; l < automationUsers.length; l++) {
                          let tasks_user = {
                            merchantUserId: automationUsers[l]?.merchant_user?.id,
                            taskId: data.id,
                            created_by: createdBy,
                          }
                          await TaskUser.create(tasks_user);
                          if(i == 0) {
                            await Notification.create({moduleId: data.id, is_read: 0, toMerchantId: userInfo.merchant_id, description: 'Reminder - ' + notificationDescription, read_by:automationUsers[l]?.merchant_user?.id, module: 'automation'});
                          }                          
                          // this.sendSocketRequest(req);
                        }
                      }
                    });
                  }
                  // this.sendSocketRequest(req);
                }            
              }
            }
          }
        }
      }
    })
  }

  toJSONLocal(date) {
    var local = new Date(date);
    local.setMinutes(date.getMinutes() - date.getTimezoneOffset());
    return local.toJSON().slice(0, 10);
  }

  getAddess(address, addressVal) {    
    this.addressArr = addressVal?.split(',')
    let addressData = ""
    if (this.addressArr && this.addressArr?.length > 0) {
      for (let i = 0; i < this.addressArr?.length; i++) {
        if (this.addressArr[i] === 'City Name') {
          addressData += (address?.city && (address?.city + ', ') || '')
        }
        if (this.addressArr[i] === 'Street Name') {
          addressData += (address?.street_name && (address?.street_name + ',') || '')
        }
        if (this.addressArr[i] === 'Country Name') {
          addressData += (address?.country && (address?.country + ',') || '')
        }
        if (this.addressArr[i] === 'Zip Code') {
          addressData += (address?.postal_code && (address?.postal_code + ', ') || '')
        }
        if (this.addressArr[i] === 'House Number') {
          addressData += (address?.house_number && (address?.house_number + ', ') || '')
        }
        if (this.addressArr[i] === 'Interior Number') {
          addressData += (address?.interior_number && (address?.interior_number + ', ') || '')
        }
        if (this.addressArr[i] === 'State Name') {
          addressData += (address?.state && (address?.state + ', ') || '')
        }
      }
      let addresses = addressData
      return addresses;
    } else {
      return ((address?.interior_number && (address?.interior_number + ', ') || '') + (address?.state && (address?.state + ', ') || '') +
        (address?.city && (address?.city + ', ') || '') + (address?.street_name && (address?.street_name + ',') || '') +
        (address?.house_number && (address?.house_number + ', ') || '') + (address?.postal_code && (address?.postal_code + ', ') || '') + (address?.country && address?.country || ''))?.trim() || '';
    }

  }

  async sendMail(templateBody, toMail, fromMail, subject, attachments = null, contact_id, merchant_user, merchant_id, lead_deal_id) {
    const merchantUsers = await MerchantUser.findOne({include: MerchantUserDetails, where: {id: merchant_user.id}});
    const merchantDetails = await MerchantDetails.findOne({where: {merchantId: merchant_id}});
    const merchant = await Merchant.findOne({where: {id: merchant_id}});
    const merchantContact = await MerchantContact.findAll({where: {merchantId: merchant?.id}});
    const merchantAddress = await MerchantMailingAddress.findAll({where: {merchantId: merchant?.id}});
    const merchantUserRelation = await MerchantUserRelation.findOne({include: [MerchantUser],where: {merchantId: merchant_id, superadmin: 1}});
    let merchant_phone;
    let merchant_address = [];
    for(let i = 0; i < merchantContact?.length; i++) {
      merchant_phone = merchantContact[i].mobile_number;
    }    
    for(let i = 0; i < merchantAddress?.length; i++) {
      merchant_address.push(merchantAddress[i].mobile_number);
    }


    let merchantContacts;
    let merchantContactAgent;    
    let merchantOrganization;
    let merchantOrganizationTags;
    let merchant_customer_tags = [];
    let merchant_customer_country;
    let merchant_customer_phone;
    let merchant_customer_address;
    let merchant_organization_address;
    let merchant_organization_phone;
    let merchant_organization_tags = [];    

    if(contact_id) {
      merchantContacts = await MerchantCustomer.findOne({include: [{
              model: MerchantCustomerContacts,
              attributes: ['id', 'countryId', 'mobile_number', 'name', 'order'],
              include: [Country],
              order: [['order', 'asc']]
            },
            { model: MerchantCustomerTags, attributes: ['id', 'name'] },
            { model: FormContacts, attributes: ['id', 'name', 'color'] },
            { model: MerchantCustomerMainAddress, order: ['id']}
          ], 
          where: {id: contact_id}
      });
      merchantContactAgent = await MerchantUser.findOne({include: MerchantUserDetails, where: {id: merchantContacts?.agent}});      
      merchantOrganization = await MerchantOrganizationMembers.findOne({include: {model: MerchantOrganization, include: [MerchantOrganizationContacts, merchantOrganizationEmails, MerchantOrganizationMainAddress]}, where: {merchantCustomerId: merchantContacts?.id}});
      if(merchantOrganization) {
        merchantOrganizationTags = await MerchantOrganizationTags.findAll({where: {merchantOrganizationId: merchantOrganization?.merchantOrganizationId}});  
      }
      

      for(let i = 0; i < merchantContacts?.merchant_customer_tags?.length; i++) {
        merchant_customer_tags.push(merchantContacts?.merchant_customer_tags[i].name);
      }
      for(let i = 0; i < merchantContacts?.merchant_customer_contacts?.length; i++) {      
        merchant_customer_phone = (merchantContacts?.merchant_customer_contacts[i]?.mobile_number);
      }
      for(let i = 0; i < merchantContacts?.merchant_customer_main_addresses?.length; i++) {
        merchant_customer_address = this.getAddess(merchantContacts?.merchant_customer_main_addresses[i], merchantDetails?.address_formate);      
      }      
      for(let i = 0; i < merchantOrganization?.merchant_organizations?.merchant_organization_main_addresses?.length; i++) {
        merchant_organization_address = this.getAddess(merchantOrganization?.merchant_organizations?.merchant_organization_main_addresses[i], merchantDetails?.address_formate);      
      }      
      for(let i = 0; i < merchantOrganization?.merchant_organizations?.merchant_organization_contacts?.length; i++) {      
        merchant_organization_phone = (merchantOrganization?.merchant_organizations?.merchant_organization_contacts[i]?.mobile_number);
      }      
      for(let i = 0; i < merchantOrganizationTags?.length; i++) {
        merchant_organization_tags.push(merchantOrganizationTags[i].name);
      }
    }

    let leadDeal;
    let leadDealType;
    let leadDealStage;
    let leadDealTags;
    let lead_tags = [];
    if(lead_deal_id) {
      leadDeal = await MerchantLeadDeals.findOne({where: {id: lead_deal_id}});
      leadDealType = await MerchantLeadDealTypes.findOne({where: {id: leadDeal?.deal_type_id}});
      leadDealStage = await MerchantLeadDealStages.findOne({where: {id: leadDeal?.deal_stage_id}});
      leadDealTags = await MerchantLeadDealTags.findAll({where: {id: leadDeal?.deal_stage_id}});      
      for(let i = 0; i < leadDealTags?.length; i++) {
        lead_tags.push(leadDealTags[i].name);
      }
    }

    let mergeTags = [
      {
        tag: '{{member.member_name}}',
        value: merchantUsers?.fname || ''
      },
      {
        tag: '{{member.member_last_name}}',
        value: merchantUsers?.lname || ''
      },
      {
        tag: '{{member.member_Email}}',
        value: merchantUsers?.email || ''
      },
      {
        tag: '{{member.member_job_title}}',
        value: merchantUsers?.merchant_user_details?.job_title || ''
      },
      {
        tag: '{{member.member_team}}',
        value: '',
      },
      {
        tag: '{{contact.firstname}}',
        value: merchantContacts?.firstname || ''
      },
      {
        tag: '{{contact.lastname}}',
        value: merchantContacts?.lastname || ''
      },
      {
        tag: '{{contact.contact_country}}',
        value: merchant_customer_country || ''
      },
      {
        tag: '{{contact.contact_tags}}',
        value: merchant_customer_tags?.join(", ")  || ''
      },
      {
        tag: '{{contact.contact_source_of_contact}}',
        value: merchantContacts?.form_contacts?.name || ''
      },
      {
        tag: '{{contact.contact_phone}}',
        value: merchant_customer_phone || ''
      },
      {
        tag: '{{contact.contact_address}}',
        value: merchant_customer_address || ''
      },
      {
        tag: '{{contact.contact_additional_fields}}',
        value: ''
      },
      {
        tag: '{{contact.contact_assigned_member}}',
        value: merchantContactAgent?.fname + ' ' + merchantContactAgent?.lname || ''
      },
      {
        tag: '{{organization.organization_name}}',
        value: merchantOrganization?.merchant_organization?.name || ''
      },
      {
        tag: '{{organization.organization_phone_number}}',
        value: merchant_organization_phone || ''
      },
      {
        tag: '{{organization.organization_address}}',
        value: merchant_organization_address || ''
      },
      {
        tag: '{{organization.organization_tags}}',
        value: merchant_organization_tags?.join(", ") || ''
      },
      {
        tag: '{{workspace.workspace_business_name}}',
        value: merchant?.business_name || ''
      },
      {
        tag: '{{workspace.workspace_commercial_name}}',
        value: merchant?.commercial_name || ''
      },
      {
        tag: '{{workspace.workspace_tax_id}}',
        value: merchant?.sale_tax_id || ''
      },
      {
        tag: '{{workspace.workspace_email}}',
        value: merchantUserRelation?.merchant_user?.email || ''
      },
      {
        tag: '{{workspace.workspace_phone_number}}',
        value: merchant_phone || ''
      },
      {
        tag: '{{workspace.workspace_address}}',
        value: merchant_address || ''
      },
      {
        tag: '{{lead.deal_title}}',
        value: leadDeal?.name || ''
      },
      {
        tag: '{{lead.deal_type}}',
        value: leadDealType?.name || ''
      },
      {
        tag: '{{lead.deal_stage}}',
        value: leadDealStage?.name || ''
      },
      {
        tag: '{{lead.deal_description}}',
        value: leadDeal?.description || ''
      },
      {
        tag: '{{lead.deal_tags}}',
        value: lead_tags?.join(", ") || ''
      },
      {
        tag: '{{lead.deal_forecast_date}}',
        value: leadDeal?.forecast_date || ''
      },
      {
        tag: '{{lead.deal_value}}',
        value: leadDeal?.value || ''
      }
    ];

    if (templateBody) {
      for (let i = 0; i < mergeTags.length; i++) {
        if (templateBody?.match(mergeTags[i].tag)) {
          templateBody = templateBody?.split(mergeTags[i].tag).join(mergeTags[i].value);
        }

        if (subject?.match(mergeTags[i].tag)) {
          subject = subject?.split(mergeTags[i].tag).join(mergeTags[i].value);
        }
      }
    }
 

    // templateBody = templateBody.replaceAll('{{member.member_name}}',merchantUsers?.fname + ' ' + merchantUsers?.lname);
    // templateBody = templateBody.replaceAll('{{member.member_last_name}}',merchantUsers?.lname);
    // templateBody = templateBody.replaceAll('{{member.member_Email}}',merchantUsers?.email);
    // templateBody = templateBody.replaceAll('{{member.member_job_title}}',merchantUsers?.merchant_user_details?.job_title);
    // templateBody = templateBody.replaceAll('{{member.member_team}}','');
    

    return new Promise(async (resolve, reject) => {
        const body = {
            // fromMail: fromMail,
            from: fromMail,
            to: toMail,
            subject: subject,
            html: templateBody,
        }
        // console.log(body);

        await this.sendEmailTo(body, attachments);
    });
  }

  async sendEmailTo(body, attachments, merchantUserId) {    
      return new Promise((resolve, reject) => {
          const old_attachments = body.otherAttachments ? JSON.parse(body.otherAttachments) : []
          const func = async (attachments) => {
              return new Promise((resolve, reject) => {
                  this.getS3SignatureUrl({ bucket: process.env.S3BUCKET + "/" + process.env.S3BUCKETPROFILE, key: attachments.key }).then((res) => {
                      resolve({
                          content: res?.Body?.toString('base64'),
                          filename: attachments.name,
                          type: attachments.type,
                          disposition: 'attachment'
                      })
                  }).catch((err) => { console.log(err) })
              });
          };

          for (let i = 0; i < old_attachments.length; i++) {
              attachments.push(func(old_attachments[i]));
          }

          const requestBody = {
              ...body,
              attachments: (old_attachments.length) ? JSON.stringify([...old_attachments]) : [],
          }
          
          try {                
            this.send({...requestBody, attachments: requestBody.attachments, to: requestBody.to}).then(async (res) => {
                // const sentContacts = []
                // const sentMail: any = await this.createSendEmails(requestBody, merchantUserId["x-user-id"], merchantUserId.merchantid)                      
              });
          } catch (error) {
              console.log(error);
              reject(error);
          }
      });
  }
  
  // sendMail(templateBody, toMail, fromMail, subject, attachments = null) {
  //   return new Promise(async (resolve, reject) => {
  
  //     if (attachments != null) {
  //       await sendEmail(fromMail, toMail, subject, templateBody, attachments).then(() => {
  //         resolve(); // Resolve the promise when email is sent successfully
  //       })
  //       .catch(error => {
  //         console.error(error);
  //         reject(error); // Reject the promise if there's an error sending the email
  //       });
  //     } else {
  //       await sendEmail(fromMail, toMail, subject, templateBody).then(() => {
  //         resolve(); // Resolve the promise when email is sent successfully
  //       })
  //       .catch(error => {
  //         console.error(error);
  //         reject(error); // Reject the promise if there's an error sending the email
  //       });
  //     }        
  //   });
  // };
}
