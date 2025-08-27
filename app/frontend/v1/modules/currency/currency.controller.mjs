'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import { Currency } from './currency.model.mjs';


/**
 * A class that can return the number 10
 */
export default class CurrencyController extends Common {
  constructor() {
    super(Currency);
    this.viewPath = '../app/frontend/v1/view/pages/currency';
  }
}