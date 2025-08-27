'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import {Permission} from './permission.model.mjs';

/**
 * A class for Permission
 */
export default class PermissionController extends Common {
  /**
   *
   */
  constructor() {
    super(Permission);
    this.request;
    this.response;
  }
}
