'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import {Cmspage} from './cmspage.model.mjs';
import Op  from 'sequelize';
/**
 * A class that can return the number 10
 */
export default class CmspageController extends Common {
/**
 *
 */
  constructor() {
    super(Cmspage);
    this.viewPath = '../app/frontend/v1/view/pages/user';
    this.getstaticconent = this.getstaticconent.bind(this);  
  }
   /**
   * CMS Page Search
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  getstaticconent(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      const query = {
        where :{
          id:  this.request.params.id,
          status: {[Op.Op.in]: [0, 1]},
        },
        raw: true
      }
      
      const cmsData = await Cmspage.findOne(query);
      if(cmsData) {
        cmsData.translation = await this.getTranslatedData(cmsData.translations);
        this.returnData(req, res, resolve, reject, null, cmsData);
      } else {
        const customError = new Error('ValidationError');
        customError.name = 'ValidationError';
        customError.errors = [{
          'field': 'field',
          'path': 'field',
          'message': 'Page not found.',
        }];
        this.returnData(req, res, resolve, reject, customError, {});      
      }
    });
  }
  /**
   * CMS Page Search
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  bulkUpdate(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      // create array of id
      const criteria = {
        id: {
          $in: this.request.ids || this.request.body.ids,
        },
      };
      // value update here
      const setValue = {};
      if (this.request.action == 'update' ||
        this.request.body.action == 'update') {
        setValue['status'] = this.request.value || this.request.body.value;
      }
      if (this.request.action == 'delete' ||
        this.request.body.action == 'delete') {
        setValue['status'] = this.request.value || this.request.body.value;
      }
      if (Object.keys(setValue).length > 0) {
        this.Modal
            .update(criteria, setValue, {
              multi: true,
            })
            .then((data, err) => {
              if (err) {
                this.returnData(req, res, resolve, reject, err, []);
              } else {
                this.returnData(req, res, resolve, reject, null, data);
              }
            });
      } else {
        this.returnData(req, res, resolve, reject, err, []);
      }
    });
  }
}
