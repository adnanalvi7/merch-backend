/* eslint-disable new-cap */
'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import {Language} from './language.model.mjs';
import * as ResponseModule from '../../common/services/response.mjs';
import Op from 'sequelize';
/**
 * A class that can return the number 10
 */
export default class LanguageController extends Common {
/**
 *
 */
  constructor() {
    super(Language);
    this.viewPath = '../app/frontend/v1/view/pages/user';
    this.index = this.index.bind(this);
    this.create = this.create.bind(this);
    this.update = this.update.bind(this);
  }


  
    /**
     * Lang List
     * @param  {object} req
     * @param  {object} res
     * @return  {object} Promise
     */
  
    index(req, res) {
      return new Promise((resolve, reject) => {
        this.request = req;
        this.response = res;
        this.request.body.sortField = 'name';
        this.request.body.sortOrder = 'asc';
        super.index(this.request, this.response).then(async (results) => {
          delete this.request.requestType;
          this.returnData(req, res, resolve, reject, null, results);
        }).catch((err) => {
          delete this.request.requestType;
          this.returnData(req, res, resolve, reject, err, []);
        });
      });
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
      this.request.reqObj = {
        where : {
          'name': req.body.name,
          'locale': req.body.locale,
          'status': {[Op.Op.ne]: 2},
        }
      };
      super.checkUnique().then((uniqueFlag) =>{
        if (uniqueFlag) {
          const customError = new Error('ValidationError');
          customError.name = 'ValidationError';
          customError.errors = [{
            'field': 'name',
            'path': 'name',
            'message': 'Record already exists.',
          }];
          ResponseModule.respError(req, res, customError);
        } else {
          super.create(this.request, this.response).then((data) => {
            resolve(super.preparedPayload(data, 1));
          }).catch((err) => {
            reject(super.preparedPayload(err, 0));
          });
        }
      });
    });
  }

  /**
  * Update a record identified by the reference id in the request
  * @param {object} req
  * @param {object} res
  * @return {object} Promise
  */
  update(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.reqObj = {
        where : {
          'name': req.body.name,
          'locale': req.body.locale,
          'id': {
            [Op.Op.ne]: req.body.id
          },
          'status': {
            [Op.Op.ne]: 2
          },
        }        
      };
      super.checkUnique().then((uniqueFlag) =>{
        if (uniqueFlag) {
          const customError = new Error('ValidationError');
          customError.name = 'ValidationError';
          customError.errors = [{
            'field': 'name',
            'path': 'name',
            'message': 'Record already exists.',
          }];
          ResponseModule.respError(req, res, customError);
        } else {
          super.update(this.request, this.response).then((data) => {
            resolve(super.preparedPayload(data, 1));
          }).catch((err) => {
            reject(super.preparedPayload(err, 0));
          });
        }
      });
    });
  }
}
