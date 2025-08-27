'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import { Units } from './units.model.mjs';


/**
 * A class that can return the number 10
 */
export default class CategoryController extends Common {
  constructor() {
    super(Units);
    this.viewPath = '../app/frontend/v1/view/pages/units';
  }
}