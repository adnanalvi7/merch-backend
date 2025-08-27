'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import {UserGroup} from './userGroup.model.mjs';
import * as ResponseModule from '../../common/services/response.mjs';
import Op from 'sequelize';

/**
 * A class that can return the number 10
 */
export default class UserGroupController extends Common {
  /**
   *
   */
  constructor() {
    super(UserGroup);
    this.create = this.create.bind(this);
    this.update = this.update.bind(this);
    this.index = this.index.bind(this);
  }
  /**
   * @param  {object} req
   * @param  {object} res
   * Common Function for Create Record
   * @return {object} Promise
   */
  
  index(req, res) {
    return new Promise((resolve, reject) => {
        this.request = req;
        this.response = res;      
        //this.request.body.filter.userType = 1;
        this.request.requestType = 'return';
        super.index(this.request, this.response).then(async (results) => {
          const arrResult = [];
          for (let i = 0; i < results.length; i ++) {
            const rs = results[i];
            //rs.rights = JSON.parse(rs.rights);            
            arrResult.push(rs);
          }
          delete this.request.requestType;   
          this.returnData(req, res, resolve, reject, null, arrResult);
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
          this.request.body.permission = JSON.stringify(this.request.body.permission);         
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
          'id': { [Op.Op.ne]: req.body.id},
          'status': { [Op.Op.ne]: 2},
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
          this.request.body.permission = JSON.stringify(this.request.body.permission);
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
