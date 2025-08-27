'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import { Icons } from './icons.model.mjs';


/**
 * A class that can return the number 10
 */
export default class IconsController extends Common {
  constructor() {
    super(Icons);
  }
  
}