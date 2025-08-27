'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import { CustomerCustomField } from './customerCustomField.model.mjs';
import { AppConstant } from '../../common/utilities/app.constants.mjs';
import { CustomerCustomFieldValues } from './customerCustomFieldValues.model.mjs';
import { CustomerCustomFieldDatas } from '../merchantCustomer/customerCustomFieldData.model.mjs';
import Op from 'sequelize';


/**
 * A class that can return the number 10
 */
export default class CustomerCustomFieldController extends Common {
  constructor() {
    super(CustomerCustomField);
    this.index = this.index.bind(this);
    this.create = this.create.bind(this);
    this.update = this.update.bind(this);
    this.view = this.view.bind(this);
    this.delete = this.delete.bind(this);
    this.updateCustomeOrder = this.updateCustomeOrder.bind(this);
    this.viewPath = '../app/frontend/v1/view/pages/team';
  }

  /**
   * Goal List
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */

  index(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.body.nest = true;
      this.request.body.rawNest = true;
      this.request.requestType = 'return';
      this.request.body.sortOrder = 'asc';
      this.request.body.where = { 'merchantId': this.request.merchantId };
      this.request.body.useLiteralAsItis = 1;
      this.request.body.sortField = '`order` asc, customer_custom_field_values.id ASC',
      this.request.body.include = [
        { model: CustomerCustomFieldValues }
      ];
      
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
   * Goal Insert
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */

  create(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.requestType = 'return';
      this.request.body.merchantId = this.request.merchantId
      this.request.body.include = [
        CustomerCustomFieldValues
      ];
      super.create(req, res).then(async (results) => {
        if (this.request.body.customer_custom_field_values?.length) {
          await CustomerCustomFieldValues.destroy({ where: { custom_field_id: results.id } });
        }
        if (req.body.customer_custom_field_values?.length) {
          for (const item of req.body.customer_custom_field_values) {
            await CustomerCustomFieldValues.create({ customerCustomFieldId:  results.id, status: 1, value: item.value})
           }
        }
      
        delete req.requestType;

        this.returnData(req, res, resolve, reject, null, results);
      }).catch((err) => {
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, err, []);
      });
    });
  }

   /**
   * Goal Insert
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */

    update(req, res) {
      return new Promise(async (resolve, reject) => {
        this.request = req;
        this.response = res;
        this.request.requestType = 'return';
        this.request.body.merchantId = this.request.merchantId
        const id = this.request.body.id;
        // this.request.body.include = [
        //   CustomerCustomFieldValues
        // ];
        if (this.request.body.customer_custom_field_values?.length) {
          await CustomerCustomFieldValues.destroy({ where: { custom_field_id: id } });
        }
        super.update(this.request, this.response).then(async (results) => {
          
          delete this.request.requestType;
          if (this.request.body.customer_custom_field_values?.length) {
            for (const item of this.request.body.customer_custom_field_values) {
              await CustomerCustomFieldValues.create({ customerCustomFieldId:  id, status: 1, value: item.value});  
             }
          }
          this.returnData(req, res, resolve, reject, null, results);
        }).catch((err) => {
          console.log("");
          console.log("errr", err);
          delete this.request.requestType;
          this.returnData(req, res, resolve, reject, err, []);
        });
      });
    }

  /**
  * Goal List
  * @param  {object} req
  * @param  {object} res
  * @return  {object} Promise
  */
  view(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.requestType = 'return';
      this.request.body.include = [
        CustomerCustomFieldValues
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

  delete(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.requestType = 'return';
      super.delete(this.request, this.response)
        .then(async (data) => {
          let id = this.request.params.id
          await CustomerCustomFieldValues.destroy({ where: { custom_field_id: id } });
          await CustomerCustomFieldDatas.destroy({ where: { custom_field_id: id } });
          delete this.request.requestType;
          this.returnData(req, res, resolve, reject, null, data);
        }).catch((err) => {
          this.returnData(req, res, resolve, reject, err, []);
        });
    });
  }

  updateCustomeOrder(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      if (this.request.body && this.request.body != undefined && this.request.body?.data?.length > 0) {
        await this.request.body?.data.forEach(async (dealType, index) => {
          await CustomerCustomField.update({ order: index + 1 }, { where: { id: dealType.id } })
        });
        this.returnData(req, res, resolve, reject, null, '');
      } else {
        this.returnData(req, res, resolve, reject, "sorry there is something wrong", '');
      }
    });
  }

}
