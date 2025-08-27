'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import { WareHouse } from './warehouse.model.mjs';
import Op from 'sequelize';


/**
 * A class that can return the number 10
 */
export default class CategoryController extends Common {
  constructor() {
    super(WareHouse);
    this.index = this.index.bind(this);
    this.viewPath = '../app/frontend/v1/view/pages/warehouse';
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
        merchantId: { [Op.Op.or]: [this.request.headers.merchantid] }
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