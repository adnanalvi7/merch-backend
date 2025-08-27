'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import { MerchantLeadNoteActivity } from './merchantLeadNoteActivity.model.mjs';
import Op from 'sequelize';

/**
 * A class that can return the number 10
 */
export default class MerchantLeadNoteActivityController extends Common {
  constructor() {
    super(MerchantLeadNoteActivity);
    this.index = this.index.bind(this);
    this.viewPath = '../app/frontend/v1/view/pages/merchantLeadNotes';
  }


  /**
  * Notes Activity List
  * @param  {object} req
  * @param  {object} res
  * @return  {object} Promise
  */
  index(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.requestType = 'return';
      this.request.body.where = {
        merchantId: { [Op.Op.or]: [null, this.request.merchantId] }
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