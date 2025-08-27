'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import { State } from './state.model.mjs';


/**
 * A class that can return the number 10
 */
export default class StateController extends Common {
  constructor() {
    super(State);
    this.viewPath = '../app/frontend/v1/view/pages/country';
  }
}