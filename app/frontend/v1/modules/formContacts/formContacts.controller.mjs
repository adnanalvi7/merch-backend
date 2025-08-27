'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import { FormContacts } from './formContacts.model.mjs';
import { AppConstant } from '../../common/utilities/app.constants.mjs';
import { default as Op, default as Sequelize } from 'sequelize';


/**
 * A class that can return the number 10
 */
export default class FormContactsController extends Common {
  constructor() {
    super(FormContacts);
    this.index = this.index.bind(this);
    this.create = this.create.bind(this);
    this.view = this.view.bind(this);
    this.update=this.update.bind(this);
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
      this.request.body.where = { merchant_id: this.request.merchantId, label: null };

      if (this.request?.body?.label) {
          // Handle the case where a label exists
          this.request.body.where = { merchant_id: this.request.merchantId, label: this.request?.body?.label };
          this.Modal.findAll({ where: { merchant_id: this.request.merchantId, label: this.request?.body?.label } })
              .then(async (results) => {
                  if (!results.length) {
                    let defaultData
                      // Handle specific cases where results are empty
                      if (this.request?.body?.label == 'Address') {
                          defaultData = [
                              {
                                  name: 'Mailing Address',
                                  label: this.request?.body?.label,
                                  merchantId: this.request.merchantId,
                              },
                              {
                                  name: 'Billing Address',
                                  label: this.request?.body?.label,
                                  merchantId: this.request.merchantId,
                              },
                          ];
                      } else {
                          defaultData = [
                              {
                                  name: 'Office',
                                  label: this.request?.body?.label,
                                  merchantId: this.request.merchantId,
                              },
                              {
                                  name: 'Mobile',
                                  label: this.request?.body?.label,
                                  merchantId: this.request.merchantId,
                              },
                              {
                                  name: 'Home',
                                  label: this.request?.body?.label,
                                  merchantId: this.request.merchantId,
                              },
                          ];
                      }

                      this.Modal.bulkCreate(defaultData)
                          .then(async (results) => {
                      resolve(results)          
                })
                          .catch((error) => {
                              // Handle the error when bulkCreate fails
                              console.error(error);
                              reject(error);
                          });
                  } else {
                      super.index(this.request, this.response)
                          .then(async (results) => {
                              delete this.request.requestType;
                      resolve(results)          
                          })
                          .catch((error) => {
                              // Handle the error when super.index fails
                              console.error(error);
                              reject(error);
                          });
                  }
              })
              .catch((error) => {
                  // Handle the error when Modal.findAll fails
                  console.error(error);
                  reject(error);
              });
      } else {
          // Handle the case where no label exists
          super.index(this.request, this.response)
              .then(async (results) => {
                  delete this.request.requestType;
                  this.returnData(req, res, resolve, reject, null, results);
              })
              .catch((error) => {
                  // Handle the error when super.index fails
                  console.error(error);
                  reject(error);
              });
      }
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
      this.request.body.merchant_id = this.request.headers.merchantid;
      super.update(this.request, this.response)
        .then(async (data) => {
          delete this.request.requestType;
          this.returnData(req, res, resolve, reject, null, data);
        }).catch((err) => {
          this.returnData(req, res, resolve, reject, err, []);
        });
    });
  }

}
