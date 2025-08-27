'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import { SocialLinks } from './socialLinks.model.mjs';

/**
 * A class that can return the number 10
 */
export default class socialLinksController extends Common {
  constructor() {
    super(SocialLinks);
    this.viewPath = '../app/frontend/v1/view/pages/sociallink';
  }
}