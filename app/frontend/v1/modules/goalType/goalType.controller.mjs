'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import { GoalType } from './goaltype.model.mjs';


/**
 * A class that can return the number 10
 */
export default class GoalTypeController extends Common {
  constructor() {
    super(GoalType);
    this.viewPath = '../app/frontend/v1/view/pages/goaltype';
  }
}