'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import { TimeZone } from './timezone.model.mjs';


/**
 * A class that can return the number 10
 */
export default class TimeZoneController extends Common {
  constructor() {
    super(TimeZone);
    this.viewPath = '../app/frontend/v1/view/pages/timezone';
  }
}