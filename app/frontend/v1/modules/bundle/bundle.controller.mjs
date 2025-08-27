'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import { Bundle } from './bundle.model.mjs';


/**
 * A class that can return the number 10
 */
export default class BundleController extends Common {
  constructor() {
    super(Bundle);
    this.index = this.index.bind(this);
    this.view = this.view.bind(this);
    this.delete = this.delete.bind(this);
    this.viewPath = '../app/frontend/v1/view/pages/comment';
  }
}