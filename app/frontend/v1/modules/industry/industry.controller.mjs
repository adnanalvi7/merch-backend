'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import { Industry } from './industry.model.mjs';

/**
 * A class that can return the number 10
 */
export default class IndustryController extends Common {
  constructor() {
    super(Industry);
    this.index = this.index.bind(this);
    this.viewPath = '../app/frontend/v1/view/pages/industries';
  }


  /**
   * Item List
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  index(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.body.sortOrder = 'asc';
      this.request.body.sortField = 'name',
      this.request.requestType = 'return';
      this.request.body.where = {}
      this.request.body.where={isDefault: true}
      super.index(this.request, this.response).then(async (results) => {
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, null, results);
      }).catch((err) => {
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, err, []);
      });
    });
  }
}
