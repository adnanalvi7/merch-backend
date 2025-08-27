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
import { MerchantOrganization } from '../merchantOrganization/merchantOrganization.model.mjs';
import { MerchantRole } from '../merchantRole/merchantRole.model.mjs';
import { MerchantCustomerQuotes } from './merchantCustomerQuote.model.mjs';
import Op from 'sequelize';
import { Merchant } from '../merchant/merchant.model.mjs';
import { Currency } from '../currency/currency.model.mjs';
import { ClientTypes } from '../clientTypes/clientTypes.model.mjs';
import { MerchantCustomerQuoteFilters } from './merchantCustomerQuoteFilter.model.mjs';

/**
 * A class that can return the number 10
 */
export default class MerchantCustomerQuoteController extends Common {
  constructor() {
    super(MerchantCustomerQuotes);
    this.index = this.index.bind(this);
    this.create = this.create.bind(this);
    this.update = this.update.bind(this);
    this.saveFilter = this.saveFilter.bind(this);
    this.filterList = this.filterList.bind(this);
    this.deleteFilter = this.deleteFilter.bind(this);
    this.viewPath = '../app/frontend/v1/view/pages/merchantCustomerLead';
  }


  index(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      if (this.request.body.where) {
        if (this.request.body.where.created_at) {
          this.request.body.where.created_at = { [Op.Op.gt]: this.request.body.where.created_at };
        }
      }
      this.request.body.include = [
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
            ClientTypes,
            {
              model: MerchantCustomerMainAddress,
              include: Country,
            }
          ],
        },
        { model: Currency, attributes: ['currency_code'] }
      ];
      this.Modal = MerchantCustomerQuotes;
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
      this.request.body.merchantId = this.request.merchantId;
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

  saveFilter(req, res) {
    return new Promise(async (resolve, reject) => {
      this.Modal = MerchantCustomerQuoteFilters;
      this.request = req;
      this.response = res;
      this.request.body.merchantId = this.request.merchantId
      if (this.request.body.id) {
        let whereData = {
          where: { id: this.request.body.id }
        };
        await this.Modal.update(this.request.body, whereData).then(async (results) => {
          this.returnData(req, res, resolve, reject, null, results);
        });
      }
      else {
        const results = await this.Modal.create(this.request.body)
        this.returnData(req, res, resolve, reject, null, results);
      }
    });
  }

  /**
* @param  {object} req
* @param  {object} res
* Common Function for Create Record
* @return {object} Promise
*/

  filterList(req, res) {
    return new Promise((resolve, reject) => {
      this.Modal = MerchantCustomerQuoteFilters;
      this.request = req;
      this.response = res;
      this.request.body.where = { merchant_id: this.request.merchantId };
      super.index(this.request, this.response).then(async (results) => {
        this.returnData(req, res, resolve, reject, null, results);
      }).catch((err) => {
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

  deleteFilter(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      this.Modal = MerchantCustomerQuoteFilters;
      super.delete(this.request, this.response)
        .then(async (data) => {
          this.returnData(req, res, resolve, reject, null, data);
        }).catch((err) => {
          this.returnData(req, res, resolve, reject, err, []);
        });
    });
  }

}