'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import { MerchantPermissions } from '../merchantPermission/merchantPermission.model.mjs';
import { MerchantRole } from './merchantRole.model.mjs';
import { MerchantPermissionGroup } from '../merchantPermission/merchantPermissionGroup.model.mjs';
import { MerchantRolePermission } from './merchantRolePermission.model.mjs';
import Op from 'sequelize';
import { MerchantUser } from '../merchantUser/merchantUser.model.mjs';
import { MerchantUserRelation } from '../merchantUser/merchantUserRelation.model.mjs';


/**
 * A class that can return the number 10
 */
export default class MerchantRoleController extends Common {
  constructor() {
    super(MerchantRole);
    this.index = this.index.bind(this);
    this.create = this.create.bind(this);
    this.view = this.view.bind(this);
    this.updateRolePermission = this.updateRolePermission.bind(this);
    this.deleteMerchantRole = this.deleteMerchantRole.bind(this);
    this.viewPath = '../app/frontend/v1/view/pages/merchantrole';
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
        { model: MerchantPermissions, attributes: ['id', 'name', 'slug'], through: { attributes: [] }, include: MerchantPermissionGroup },
      ];
      this.request.body.nest = true;
      this.request.body.rawNest = true;
      this.request.requestType = 'return';
      this.request.body.sortField = 'sort_order';
      this.request.body.sortOrder = 'desc';
      this.request.body.where = {
        name: { [Op.Op.ne]: null },
        merchantid: this.request.headers.merchantid
      }
      super.index(this.request, this.response).then(async (results) => {
        delete this.request.requestType;

        if (results.length <= 0) {
          results = await MerchantRole.findAll({ where: { merchantId: 0 } });
        }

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
        { model: MerchantPermissions, attributes: ['id', 'name', 'slug'], through: { attributes: [] }, include: MerchantPermissionGroup },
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

  /**
   * Role Create
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  updateRolePermission(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.requestType = 'return';
      try {
        if (this.request.body.roles && this.request.body.roles != undefined && this.request.body.roles.length > 0) {
          this.request.body.roles.forEach(async (value) => {
            await MerchantRolePermission.destroy({ where: { merchantRoleId: value.id }, force: true });
            if (value.merchant_permissions && value.merchant_permissions != undefined && value.merchant_permissions.length > 0) {
              value.merchant_permissions.forEach(async (element) => {
                element.merchantRoleId = value.id,
                  element.merchantPermissionId = element.id,
                  delete element.id
                delete element.created_at
                delete element.updated_at
              });
              await MerchantRolePermission.bulkCreate(value.merchant_permissions, { returning: true });
            }
          });
        }
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, null, []);
      } catch (err) {
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, err.message, []);
        errorFlow = true;
      }
    });
  }

  deleteMerchantRole(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.requestType = 'return';
      try {

        switch (this.request.body.type) {
          case "deleteRecord":
            await MerchantRole.destroy({ where: { id: this.request.body.assigned_role_id } });

            const deleteRecordResult = await MerchantUser.update(
              { roleId: this.request.body.new_role_id },
              { where: { role_id: this.request.body.assigned_role_id } }
            )

            delete this.request.requestType;
            this.returnData(req, res, resolve, reject, null, deleteRecordResult);
            break;

          case "checkCount":
            const checkCountResult = await MerchantUser.count(
              { where: { role_id: this.request.body.assigned_role_id } }
            )

            delete this.request.requestType;
            this.returnData(req, res, resolve, reject, null, checkCountResult);
            break;
          default:
            await MerchantRole.destroy({ where: { id: this.request.body.assigned_role_id } });

            const deleteRecordResultw = await MerchantUser.update(
              { roleId: this.request.body.new_role_id },
              { where: { roleId: this.request.body.assigned_role_id } }
            )

            await MerchantUserRelation.update(
              { roleId: this.request.body.new_role_id }, {
              where: { roleId: this.request.body.assigned_role_id }
            })

            delete this.request.requestType;
            this.returnData(req, res, resolve, reject, null, deleteRecordResultw);
            break;
        }
      } catch (err) {
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, err.message, []);
      }
    });
  }
}

