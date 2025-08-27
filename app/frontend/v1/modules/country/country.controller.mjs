'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import { Country } from './country.model.mjs';


/**
 * A class that can return the number 10
 */
export default class CountryController extends Common {
  constructor() {
    super(Country);
    this.viewPath = '../app/frontend/v1/view/pages/country';
  }
}