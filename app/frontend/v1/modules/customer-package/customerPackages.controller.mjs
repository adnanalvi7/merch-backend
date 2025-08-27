'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import { CustomerPackageFieldDatas } from './customerPackages.model.mjs';
// import { CustomerCustomField } from './customerCustomField.model.mjs';
import { AppConstant } from '../../common/utilities/app.constants.mjs';
import Op from 'sequelize';


/**
 * A class that can return the number 10
 */
export default class CustomerPackageController extends Common {
  constructor() {
    super(CustomerPackageFieldDatas);
    this.index = this.index.bind(this);
    this.create = this.create.bind(this);
    this.update = this.update.bind(this);
    this.view = this.view.bind(this);
    this.delete = this.delete.bind(this);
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
        this.request.body.include = [
          CustomerPackageFieldDatas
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
      console.log(this.request.body,'<<<this.request is here')
      this.request.body.include = [
        CustomerPackageFieldDatas
      ];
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
        const id = req.body.id;
        if (id) {
          await CustomerPackageFieldDatas.destroy({ where: { id: id } });
        }
        req.body.merchantCustomerId = req.body.customer_id,
        super.update(this.request, this.response).then(async (results) => {
          
          delete this.request.requestType;
          if (req.body) {
              await CustomerPackageFieldDatas.create({ merchantCustomerId :  req.body.customer_id , title: req.body.title , description: req.body.description ,price: req.body.price,url: req.body.url});  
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
        CustomerPackageFieldDatas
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
          await CustomerPackageFieldDatas.destroy({ where: { "id" : id } });
          delete this.request.requestType;
          this.returnData(req, res, resolve, reject, null, data);
        }).catch((err) => {
          this.returnData(req, res, resolve, reject, err, []);
        });
    });
  }


}
