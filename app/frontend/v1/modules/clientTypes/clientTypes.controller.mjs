'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import { ClientTypes } from './clientTypes.model.mjs';
import { AppConstant } from '../../common/utilities/app.constants.mjs';


/**
 * A class that can return the number 10
 */
export default class ClientTypesController extends Common {
  constructor() {
    super(ClientTypes);
    this.index = this.index.bind(this);
    this.create = this.create.bind(this);
    this.view = this.view.bind(this);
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

}
