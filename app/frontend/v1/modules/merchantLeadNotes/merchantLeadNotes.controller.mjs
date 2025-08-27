'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import { MerchantCustomer } from '../merchantCustomer/merchantCustomer.model.mjs';
import { MerchantLeadNoteActivity } from '../merchantLeadNoteActivity/merchantLeadNoteActivity.model.mjs';
import { MerchantLeadNotes } from './merchantLeadNotes.model.mjs';

/**
 * A class that can return the number 10
 */
export default class MerchantLeadNotesController extends Common {
  constructor() {
    super(MerchantLeadNotes);
    this.index = this.index.bind(this);
    this.viewPath = '../app/frontend/v1/view/pages/merchantLeadNotes';
  }

  /**
* Notes List
* @param  {object} req
* @param  {object} res
* @return  {object} Promise
*/
  index(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.body.include = [{ model: MerchantLeadNoteActivity },{ model: MerchantCustomer }];
      this.request.body.nest = true;
      this.request.body.rawNest = true;
      this.request.requestType = 'return';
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