'use strict';

/**
 * A class that can return the number 10
 */
export default class ErrorController {
/**
 *
 */
  constructor() {
    this.request;
    this.response;
    this.notFound = this.notFound.bind(this);
    this.unAuthorize = this.unAuthorize.bind(this);
  }

  /**
   * 404
   * @param  {object} req
   * @param  {object} res
   */
  notFound(req, res) {
    res.render('../app/frontend/v1/view/pages/error/not-found/not-found');
  }

  /**
   * 404
   * @param  {object} req
   * @param  {object} res
   */
  unAuthorize(req, res) {
    res.render('../app/frontend/v1/view/pages/error/un-authorize/un-authorize');
  }
}
