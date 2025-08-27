'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import { Addon } from './addon.model.mjs';
import { MerchantAddon } from '../merchant/merchantAddon.model.mjs';
import { Merchant } from '../merchant/merchant.model.mjs';
import { Plan } from '../plan/plan.model.mjs';
import { PlanPrice } from '../plan/planprice.model.mjs';
import { AddonPlan } from '../addon_plan/planaddon.model.mjs';
import * as ResponseModule from '../../common/services/response.mjs';

/**
 * A class that can return the number 10
 */
export default class AddonController extends Common {
  /**
   *
   */
  constructor() {
    super(Addon);
    this.index = this.index.bind(this);
    this.viewPath = '../app/frontend/v1/view/pages/addon';
  }

   /**
   * Addon Listing
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  index(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.body.nest = true;
      this.request.requestType = 'return';      
      const merchantId = req.headers.merchantid;
      const merchantData = await Merchant.findOne({where: {id : merchantId}});
      const selectedPlan = await PlanPrice.findOne({include: Plan, where: { id: merchantData.planPriceId }, paranoid: false });
      // if(merchantData.stripeCustomerId) {
        const addonPlan = await AddonPlan.findAll({where: {planId: selectedPlan?.plan?.id}});
        this.request.body.filter = {};
        this.request.body.filter.id = [];
        for(let i=0;i<addonPlan.length;i++) {
          this.request.body.filter.id.push(addonPlan[i].addonId);
        }
        console.log(this.request.body)
        super.index(this.request, this.response).then(async (results) => {
          delete this.request.requestType;
          let resultData;
          if(merchantId) {
            const promises = results.map(async(result) => {
              const merchantAddon = await MerchantAddon.findOne({where: {merchantId: merchantId, addonId: result.id}})
              result.quantity = merchantAddon ? merchantAddon.quantity : 0;
              return result;
            })
            resultData = await Promise.all(promises);
          } else {
            resultData = results;
          }        
          this.returnData(req, res, resolve, reject, null, resultData);
        }).catch((err) => {
          delete this.request.requestType;
          this.returnData(req, res, resolve, reject, err, []);
        });
      // } else {        
      //   ResponseModule.respSuccess(req, res, []);
      // }
    });
  }
}
