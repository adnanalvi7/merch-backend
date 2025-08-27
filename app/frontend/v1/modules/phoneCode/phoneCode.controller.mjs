'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import { PhoneCode } from './phonecode.model.mjs';


/**
 * A class that can return the number 10
 */
export default class PhoneCodeController extends Common {
  constructor() {
    super(PhoneCode);
    this.viewPath = '../app/frontend/v1/view/pages/phonecode';
  }
}