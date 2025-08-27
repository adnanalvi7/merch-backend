'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import { MerchantCustomer } from '../merchantCustomer/merchantCustomer.model.mjs';
import { MerchantCustomerTags } from '../merchantCustomer/merchantCustomerTags.model.mjs';
import { MerchantCustomerLeads } from '../merchantCustomerLead/merchantCustomerLead.model.mjs';
// import { MerchantCustomerLeadTags } from '../merchantCustomerLead/merchantCustomerLeadTags.model.mjs';
import { MerchantLeadNoteActivity } from '../merchantLeadNoteActivity/merchantLeadNoteActivity.model.mjs';
import { MerchantOrganization } from '../merchantOrganization/merchantOrganization.model.mjs';
import { MerchantDealStage } from './merchantDealStage.model.mjs';

/**
 * A class that can return the number 10
 */
export default class MerchantDealStageController extends Common {
  constructor() {
    super(MerchantDealStage);
    this.index = this.index.bind(this);
    this.viewPath = '../app/frontend/v1/view/pages/merchantDealStage';
  }

  index(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.body.sortOrder = 'asc';
      this.request.body.sortField = 'order',
        MerchantDealStage.hasMany(MerchantCustomerLeads)
      this.request.body.include = [
        {
          model: MerchantCustomerLeads, required: false, where: { merchant_id: this.request.merchantId },
          include: [
            {
              model: MerchantCustomer,
              include: [
                { model: MerchantOrganization, through: { attributes: [] } },
              ]
            },
            // MerchantCustomerLeadTags,
            MerchantLeadNoteActivity
          ]
        }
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
}