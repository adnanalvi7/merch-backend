'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import { Comment } from './comment.model.mjs';


/**
 * A class that can return the number 10
 */
export default class CommentController extends Common {
  constructor() {
    super(Comment);
    this.index = this.index.bind(this);
    this.view = this.view.bind(this);
    this.delete = this.delete.bind(this);
    this.viewPath = '../app/frontend/v1/view/pages/comment';
  }
}