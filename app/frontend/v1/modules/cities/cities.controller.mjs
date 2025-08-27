'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import { Cities } from './cities.model.mjs';
import { AppConstant } from '../../common/utilities/app.constants.mjs';


/**
 * A class that can return the number 10
 */
export default class CitiesController extends Common {
  constructor() {
    super(Cities);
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
      this.request.body.sortField = 'name';
      this.request.body.sortOrder = 'asc';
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
