'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import { Taxes } from './taxes.model.mjs';


/**
 * A class that can return the number 10
 */
export default class CategoryController extends Common {
  constructor() {
    super(Taxes);
    this.viewPath = '../app/frontend/v1/view/pages/taxes';
  }
}