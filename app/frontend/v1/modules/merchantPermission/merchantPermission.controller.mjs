'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import { MerchantPermissions } from './merchantPermission.model.mjs';
import { MerchantPermissionGroup } from './merchantPermissionGroup.model.mjs';
/**
 * A class that can return the number 10
 */
export default class MerchantRoleController extends Common {
  constructor() {
    super(MerchantPermissions);
    this.index = this.index.bind(this);
    this.create = this.create.bind(this);
    this.view = this.view.bind(this);
    this.viewPath = '../app/frontend/v1/view/pages/merchantpermission';
  }

  /**
   * MerchantUser completeregistration
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  index(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.body.include = [
        { model: MerchantPermissionGroup, attributes: ['id', 'name']},
      ];
      this.request.body.nest = true;
      this.request.body.rawNest = true;
      this.request.requestType = 'return';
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
   * Role Create
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
   create(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.requestType = 'return';
      this.request.body.include = ['merchant_roles_permissions'];
      console.log(this.request.body);
      super.create(this.request, this.response).
        then(async (data) => {
          delete this.request.requestType;
          this.returnData(req, res, resolve, reject, null, data);
        }).catch((err) => {
          console.log(err);
          this.returnData(req, res, resolve, reject, err, []);
        });
    });
  }

  /**
   * View Merchant
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
     view(req, res) {
      return new Promise((resolve, reject) => {
        this.request = req;
        this.response = res;
        this.request.body.include = [
          { model: MerchantPermissionGroup, attributes: ['id', 'name']},
        ];
        this.request.body.nest = true;
        this.request.body.rawNest = true;
        this.request.requestType = 'return';
        super.view(this.request, this.response).then(async (results) => {
          delete this.request.requestType;
          this.returnData(req, res, resolve, reject, null, results);
        }).catch((err) => {
          delete this.request.requestType;
          this.returnData(req, res, resolve, reject, err, []);
        });
      });
    }
}

