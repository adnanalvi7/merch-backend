'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import { MerchantFieldListing } from './merchantFieldListing.model.mjs';
import Op from 'sequelize';


/**
 * A class that can return the number 10
 */

export default class MerchantFieldListingController extends Common {
  constructor() {
    super(MerchantFieldListing);
    this.saveFilter = this.saveFilter.bind(this);
    this.filterList = this.filterList.bind(this);
    this.viewPath = '../app/frontend/v1/view/pages/merchantCustomerLead';
  }

  saveFilter(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.body.merchantId = this.request.merchantId;
      this.request.body.userId = this.request.payload.id;
      this.Modal = MerchantFieldListing;
      const fieldSequence = this.request.body.field_sequence
    
      this.request.body.field = this.request.body.field.join(",")
      if(fieldSequence){
        this.request.body.field_sequence = fieldSequence.join(",")
      }
      
      let  whereData = {
        where: {
          merchantId: this.request.merchantId,
          userId: this.request.payload.id,
          module: this.request.body.module
        }
      };
      // if (this.request.body.id) {
      //   whereData = {
      //     where: {
      //       id:  this.request.body.id,
      //       module: this.request.body.module
      //     }
      //   }
      // }
      const existingData = await this.Modal.findOne(whereData);
      if (existingData) {
        this.Modal.update(this.request.body, whereData).then(async (results) => {
          this.returnData(req, res, resolve, reject, null, results);
        });
      } else {
        const results = await this.Modal.create(this.request.body).then(async (results) => {
          this.returnData(req, res, resolve, reject, null, results);
        });
      }
    });
  }

  filterList(req, res) {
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
        const promises = results.map(async (result) => {
          const temp = result;
          temp.field = result.field ? [...new Set(result.field.split(","))] : [];
          temp.field_sequence = result.field_sequence ? [...new Set(result.field_sequence.split(","))] : [];
          return temp;
        })
        const resultData = await Promise.all(promises);
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, null, resultData);
      }).catch((err) => {
        this.returnData(req, res, resolve, reject, err, []);
      });
    });
  }

}