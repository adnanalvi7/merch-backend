'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import { Country } from '../country/country.model.mjs';
import { Language } from '../language/language.model.mjs';
import { MerchantCustomer } from '../merchantCustomer/merchantCustomer.model.mjs';
import { MerchantCustomerContacts } from '../merchantCustomer/merchantCustomerContacts.model.mjs';
import { MerchantCustomerEmails } from '../merchantCustomer/merchantCustomerEmails.model.mjs';
import { MerchantCustomerMainAddress } from '../merchantCustomer/merchantCustomerMainAddress.model.mjs';
import { MerchantCustomerSocialLinks } from '../merchantCustomer/merchantCustomerSocialLinks.model.mjs';
import { MerchantCustomerTags } from '../merchantCustomer/merchantCustomerTags.model.mjs';
import { MerchantDealStage } from '../merchantDealStage/merchantDealStage.model.mjs';
import { MerchantDealType } from '../merchantDealType/merchantDealType.model.mjs';
import { MerchantOrganization } from '../merchantOrganization/merchantOrganization.model.mjs';
import { MerchantRole } from '../merchantRole/merchantRole.model.mjs';
import { MerchantCustomerLeads } from './merchantCustomerLead.model.mjs';
// import { MerchantCustomerLeadTags } from './merchantCustomerLeadTags.model.mjs';
import Op from 'sequelize';
import { MerchantLeadNoteActivity } from '../merchantLeadNoteActivity/merchantLeadNoteActivity.model.mjs';
import { Merchant } from '../merchant/merchant.model.mjs';

/**
 * A class that can return the number 10
 */
export default class MerchantCustomerLeadController extends Common {
  constructor() {
    super(MerchantCustomerLeads);
    this.index = this.index.bind(this);
    this.create = this.create.bind(this);
    this.update = this.update.bind(this);
    this.updateTags = this.updateTags.bind(this);
    this.leadStageUpdate = this.leadStageUpdate.bind(this);
    this.updateLeadStage = this.updateLeadStage.bind(this);
    this.viewPath = '../app/frontend/v1/view/pages/merchantCustomerLead';
  }






  /**
* Deal Type List
* @param  {object} req
* @param  {object} res
* @return  {object} Promise
*/
  index(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      if (this.request.body.where) {
        if (this.request.body.where.merchantDealTypeId) {
          this.request.body.where.merchantDealTypeId = { [Op.Op.in]: this.request.body.where.merchantDealTypeId };
        }
        if (this.request.body.where.merchantDealStageId) {
          this.request.body.where.merchantDealStageId = { [Op.Op.in]: this.request.body.where.merchantDealStageId };
        }
        if (this.request.body.where.merchantLeadNoteActivityId) {
          this.request.body.where.merchantLeadNoteActivityId = { [Op.Op.in]: this.request.body.where.merchantLeadNoteActivityId };
        }
        if (this.request.body.where.value) {
          this.request.body.where.value = { [Op.Op.lt]: this.request.body.where.value };
        }

        if (this.request.body.where.from_date) {
          this.request.body.where.forecastDate = { [Op.Op.between]: [this.request.body.where.from_date, this.request.body.where.to_date] };
          delete this.request.body.where.from_date
          delete this.request.body.where.to_date
        }

        if (this.request.body.where.forecast_date) {
          this.request.body.where.forecastDate = { [Op.Op.endsWith]: this.request.body.where.forecast_date };
        }
      }
      this.request.body.include = [
        MerchantDealStage,
        {
          model: MerchantDealType,
          include: {
            model: MerchantDealStage, separate: true, order: [['order', 'asc']],
            attributes: ['id', 'name', 'color']
          }
        },
        // {
        //   model: MerchantCustomerLeadTags,
        //   attributes: ['id', 'name']
        // },
        {

          model: MerchantCustomer,
          include: [
            { model: MerchantOrganization, through: { attributes: [] } },
            { model: MerchantRole, through: { attributes: [] } },
            { model: MerchantCustomerTags, attributes: ['id', 'name'] },
            MerchantCustomerContacts,
            MerchantCustomerSocialLinks,
            MerchantCustomerEmails,
            Language,
            {
              model: MerchantCustomerMainAddress,
              include: Country,
            }
          ],
        },
        { model: MerchantLeadNoteActivity }
      ];
      this.request.body.nest = true;
      this.request.body.rawNest = true;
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
 * @param  {object} req
 * @param  {object} res
 * Common Function for Create Record
 * @return {object} Promise
 */
  create(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.requestType = 'return';
      // this.request.body.include = [
      //   MerchantCustomerLeadTags
      // ];
      super.create(this.request, this.response).then(async (results) => {
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, null, results);
      }).catch((err) => {
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, err, []);
      });
    });
  }

  /**
 * @param  {object} req
 * @param  {object} res
 * Common Function for Create Record
 * @return {object} Promise
 */
  view(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.body.nest = true;
      this.request.body.raw = false;
      this.request.requestType = 'return';
      this.request.body.include = [
        // MerchantCustomerLeadTags,
        MerchantCustomer,
        MerchantLeadNoteActivity
      ];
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
 * @param  {object} req
 * @param  {object} res
 * Common Function for Create Record
 * @return {object} Promise
 */
  update(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.body.nest = true;
      this.request.body.raw = false;
      this.request.requestType = 'return';
      super.update(this.request, this.response).then(async (results) => {
        // await MerchantCustomerLeadTags.destroy({ where: { lead_id: this.request.body.id } });
        if (this.request.body.merchant_customer_lead_tags != undefined && this.request.body.merchant_customer_lead_tags.length > 0) {
          let merchant_customer_lead_tags = this.request.body.merchant_customer_lead_tags;
          merchant_customer_lead_tags.forEach(element => {
            element.merchantCustomerLeadId = this.request.body.id
            delete element.id
          });
          // await MerchantCustomerLeadTags.bulkCreate(merchant_customer_lead_tags, { returning: true });
        }
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, null, results);
      }).catch((err) => {
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, err, []);
      });
    });
  }

  /**
   * @param  {object} req
   * @param  {object} res
   * Common Function for Create Record
   * @return {object} Promise
   */
  leadStageUpdate(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      super.update(this.request, this.response).then(async (data) => {
        delete this.request.requestType;
        resolve(super.preparedPayload(data, 1));
      }).catch((err) => {
        reject(super.preparedPayload(err, 0));
      });
    });
  }

  /**
   * @param  {object} req
   * @param  {object} res
   * Common Function for Create Record
   * @return {object} Promise
   */
  updateLeadStage(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      if (this.request.body.length > 0 && this.request.body.length != undefined) {
        this.request.body.forEach(element => {
          const body = { body: element };
          super.update(body, this.response)
        });
        delete this.request.requestType;
        resolve(super.preparedPayload(data, 1));
      }
    });
  }


  updateTags(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.requestType = 'return';
      super.update(this.request, this.response)
        .then(async (data) => {
          let id = this.request.body.id
          // await MerchantCustomerLeadTags.destroy({ where: { lead_id: id } });
          if (this.request.body.merchant_customer_lead_tags != undefined) {
            let merchant_customer_lead_tags = this.request.body.merchant_customer_lead_tags;
            merchant_customer_lead_tags.forEach(element => {
              delete element.id
              element.merchantCustomerLeadId = id
            });
            // await MerchantCustomerLeadTags.bulkCreate(merchant_customer_lead_tags, { returning: true });
          }
          delete this.request.requestType;
          this.returnData(req, res, resolve, reject, null, data);
        }).catch((err) => {
          this.returnData(req, res, resolve, reject, err, []);
        });
    });
  }



}