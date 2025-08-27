'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import { Coupon } from './coupon.model.mjs';
/**
 * A class that can return the number 10
 */
export default class CouponController extends Common {
    
    constructor() {
            super(Coupon);
            this.viewPath = '../app/frontend/v1/view/pages/user';
            this.validateCoupon = this.validateCoupon.bind(this);
        }
    /**
     * @param  {object} req
     * @param  {object} res
     * Common Function for Create Record
     * @return {object} Promise
    */
     validateCoupon(req, res) {
        return new Promise(async(resolve, reject) => {
            this.request = req;
            this.response = res;
            this.request.requestType = 'return';
            // this.request.body.include = [
            //     { model: Plan, attributes: ['id','name'] }                
            //   ];
            this.request.body.where = {coupon_code: this.request.body.coupon_code};      
            this.request.requestType = 'return';      
            super.view(this.request, this.response).then(async(results) => {
                delete this.request.requestType;
                this.returnData(req, res, resolve, reject, null, results);
            }).catch((err) => {
                delete this.request.requestType;
                this.returnData(req, res, resolve, reject, err, []);
            });
        });
    }
}