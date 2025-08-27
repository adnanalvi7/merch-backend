'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import { GoalMeasure } from './goalmeasure.model.mjs';


/**
 * A class that can return the number 10
 */
export default class GoalMeasureController extends Common {
  constructor() {
    super(GoalMeasure);
    this.viewPath = '../app/frontend/v1/view/pages/goalmeasure';
  }
}