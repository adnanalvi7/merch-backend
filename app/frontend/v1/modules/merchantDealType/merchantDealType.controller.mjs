'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import { MerchantCustomerLeads } from '../merchantCustomerLead/merchantCustomerLead.model.mjs';
import { MerchantDealStage } from '../merchantDealStage/merchantDealStage.model.mjs';
import { MerchantDealType } from './merchantDealType.model.mjs';

/**
 * A class that can return the number 10
 */
export default class MerchantDealTypeController extends Common {
  constructor() {
    super(MerchantDealType);
    this.index = this.index.bind(this);
    this.update = this.update.bind(this);
    this.viewPath = '../app/frontend/v1/view/pages/merchantDealType';
  }

  /**
 * Deal Type List
 * @param  {object} req
 * @param  {object} res
 * @return  {object} Promise
 */
  index(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      MerchantDealType.hasMany(MerchantCustomerLeads)
      this.request.body.include = [
        { model: MerchantDealStage, separate: true, order: [['order', 'asc']] },
        { model: MerchantCustomerLeads }
      ];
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

  /**
 * Deal Type Update
 * @param  {object} req
 * @param  {object} res
 * @return  {object} Promise
 */
  update(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      if (this.request.body && this.request.body != undefined && this.request.body.length > 0) {
        await this.request.body.forEach(async (dealType) => {
          if (dealType.merchant_deal_stages && dealType.merchant_deal_stages != undefined && dealType.merchant_deal_stages.length > 0) {
            await dealType.merchant_deal_stages.forEach(async (dealStage, index) => {
              await MerchantDealStage.update({ order: index + 1 }, { where: { id: dealStage.id } })
            });
          }
        })
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, null, '');
      }
    });
  }

}