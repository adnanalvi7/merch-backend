'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import { TaskType } from './tasktype.model.mjs';


/**
 * A class that can return the number 10
 */
export default class TaskTypeController extends Common {
  constructor() {
    super(TaskType);
    this.index = this.index.bind(this);
    this.create = this.create.bind(this);
    this.viewPath = '../app/frontend/v1/view/pages/goaltype';
  }



  index(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      if (this.request.body?.merchant_id) {
        this.request.body.where = { 'merchantId': this.request.body.merchant_id };
      }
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




