'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import { CustomField } from './customField.model.mjs';
import { AppConstant } from '../../common/utilities/app.constants.mjs';


/**
 * A class that can return the number 10
 */
export default class CustomFieldController extends Common {
  constructor() {
    super(CustomField);
    this.index = this.index.bind(this);
    this.create = this.create.bind(this);
    this.view = this.view.bind(this);
    this.viewPath = '../app/frontend/v1/view/pages/team';
  }
}
