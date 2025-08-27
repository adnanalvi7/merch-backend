'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import { MerchantLeadReason } from './merchantLeadReason.model.mjs';

/**
 * A class that can return the number 10
 */
export default class MerchantLeadReasonController extends Common {
  constructor() {
    super(MerchantLeadReason);
    this.index = this.index.bind(this);
    this.viewPath = '../app/frontend/v1/view/pages/merchantLeadReason';
  }
}