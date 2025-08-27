'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import { MerchantCustomerFilter } from './merchantCustomerFilter.model.mjs';


/**
 * A class that can return the number 10
 */
export default class MerchantCustomerFilterController extends Common {
  constructor() {
    super(MerchantCustomerFilter);
    this.saveFilter = this.saveFilter.bind(this);
    this.filterListData = this.filterListData.bind(this);
    this.view = this.view.bind(this);
    this.viewPath = '../app/frontend/v1/view/pages/merchantCustomerLead';
  }

  saveFilter(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.body.merchantId = this.request.merchantId;
      this.request.body.userId = this.request.payload.id;
      if (this.request.body.filter) {
        // this.request.body.filter = this.request.body.filter.join(",")
        this.request.body.filter = JSON.stringify(this.request.body.filter);
      }

      if (this.request.body.filter_value_name) {
        this.request.body.filter_value_name = JSON.stringify(this.request.body.filter_value_name);
      }

      if (this.request.body.filter_key_name) {
        this.request.body.filter_key_name = JSON.stringify(this.request.body.filter_key_name);
      }

      const addedFilterData = await MerchantCustomerFilter.findOne({
        where: {
          merchantId: this.request.merchantId,
          userId: this.request.body.userId,
          title: this.request.body.title
        }
      });

      if (addedFilterData) {
        const whereData = {
          where: { id: addedFilterData.id }
        };
        await this.Modal.update(this.request.body, whereData).then(async (results) => {
          this.returnData(req, res, resolve, reject, null, results);
        });
      }
      else {
        await this.Modal.create(this.request.body).then(async (results) => {
          this.returnData(req, res, resolve, reject, null, results);
        });
      }
    });
  }

  filterListData(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.body.where = {
        merchantId: this.request.merchantId,
        userId: this.request.payload.id,
        module: this.request.body.module
      };
      this.request.requestType = 'return';
      super.index(this.request, this.response).then(async (results) => {
        delete this.request.requestType;
        const promise = results.map((data) => {
          data.filter = JSON.parse(data.filter)

          if (data.filter_value_name) {
            data.filter_value_name = JSON.parse(data.filter_value_name);
          }

          if (data.filter_key_name) {
            data.filter_key_name = JSON.parse(data.filter_key_name);
          }

          return data;
        })
        await Promise.all(promise);
        this.returnData(req, res, resolve, reject, null, results);
      }).catch((err) => {
        this.returnData(req, res, resolve, reject, err, []);
      });
    });
  }

  view(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.requestType = 'return';
      super.view(this.request, this.response).then(async (results) => {
        delete this.request.requestType;
        results.filter = JSON.parse(results.filter);

        if (results.filter_value_name) {
          results.filter_value_name = JSON.parse(results.filter_value_name);
        }

        if (results.filter_key_name) {
          results.filter_key_name = JSON.parse(results.filter_key_name);
        }
        this.returnData(req, res, resolve, reject, null, results);
      }).catch((err) => {
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, err, []);
      });
    });
  }
}