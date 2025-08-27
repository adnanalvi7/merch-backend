'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import { Plan } from './plan.model.mjs';
import { PlanPrice } from './planprice.model.mjs';
import { Addon } from '../addon/addon.model.mjs';
import { MerchantModule } from './merchantmodule.model.mjs';
import { PlanAddon } from '../addon_plan/addonplan.model.mjs';

/**
 * A class that can return the number 10
 */
export default class PlanController extends Common {
  constructor() {
    super(PlanPrice);
    this.viewPath = '../app/backend/v1/view/pages/plan';
    this.index = this.index.bind(this);
  }

  /**
 * Plan List
 * @param  {object} req
 * @param  {object} res
 * @return  {object} Promise
 */
  index(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;      
      this.request.body.include = [
        { 
          model: Plan, 
          where: { status: 1 },
          include: [
            { model: MerchantModule, attributes: ['id', 'name'], through: { attributes: [] }},
            { model: Addon, through: { attributes: [] }}
          ]
        }
      ];
      this.request.body.order = ['planId','ASC'];
      this.request.body.nest = true;
      this.request.body.rawNest = true;
      this.request.requestType = 'return';      
      const result = {};
      result.monthly = [];
      result.anually = [];
      super.index(this.request, this.response).then(async (results) => {      
        const planPricePromise = results.map(async (planPriceVal) => {
          if(planPriceVal.plan.private != '1') {
            if(planPriceVal.duration == '1') {
              result.monthly.push(planPriceVal)
            } else {
              result.anually.push(planPriceVal)
            }
          }
        });      
        await Promise.all(planPricePromise);  
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, null, result);
      }).catch((err) => {
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, err, []);
      });
    });
  }
}
