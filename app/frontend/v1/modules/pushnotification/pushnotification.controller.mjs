'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import {Pushnotification} from './pushnotification.model.mjs';
/**
 * A class that can return the number 10
 */
export default class PushnotificationController extends Common {
  /**
   *
   */
  constructor() {
    super(Pushnotification);
    this.request;
    //this.response;
    this.create = this.create.bind(this);
    this.update = this.update.bind(this);
  }
  
  /**
   * @param  {object} req
   * @param  {object} res
   * Common Function for Create Record
   * @return {object} Promise
   */
  create(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      if (req.body && req.body.data && typeof req.body.data === 'string' ) {
        this.request.body = JSON.parse(req.body.data);
      }      
      super.create(this.request, this.response).then((data) => {
        delete this.request.requestType;
        resolve(super.preparedPayload(data, 1));
      }).catch((err) => {
        reject(super.preparedPayload(err, 0));
      });
    });
  }

  /**
   * Pushnotification Create
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  update(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      if (req.body && req.body.data && typeof req.body.data === 'string' ) {
        this.request.body = JSON.parse(req.body.data);
      }
      super.update(this.request, this.response).then((data) => {
        resolve(super.preparedPayload(data, 1));
      }).catch((err) => {
        reject(super.preparedPayload(err, 0));
      });
    });
  } 
}

