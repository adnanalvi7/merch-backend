'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import { Notification } from './notification.model.mjs';
import TimeAgo from 'javascript-time-ago'
// English.
import en from 'javascript-time-ago/locale/en'
import Op from 'sequelize';
import * as ResponseModule from '../../common/services/response.mjs';

TimeAgo.addDefaultLocale(en)
/**
 * A class that can return the number 10
 */
export default class NotificationController extends Common {
  constructor() {
    super(Notification);
    this.index = this.index.bind(this);
    this.deleteAndUpdateReadStatus = this.deleteAndUpdateReadStatus.bind(this);
  }

  /**
   * Parse Upload file
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */

  index(req, res) {
    return new Promise(async (resolve, reject) => {

    this.returnData(req, res, resolve, reject, null, {"rows":[], "count": []});
    })
  }

  deleteAndUpdateReadStatus(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.requestType = 'return';
      let userId = req.headers['x-user-id'];
      let notificationId = req.body.id;
      let merchantId = req.headers.merchantid;
      let where;

      if (this.request.body.type == "delete") {
        Notification.destroy({
          where: {
            "toMerchantId": merchantId,
            "id": notificationId
          },
        }).then(async (data) => {
          delete this.request.requestType;
          let result = await this.returnUpdatedCount(merchantId, userId);
          this.sendSocketRequest(req);
          this.returnData(req, res, resolve, reject, null, result);
        }).catch((err) => {
          delete this.request.requestType;
          this.returnData(req, res, resolve, reject, err, []);
        });
      } else {
        if(notificationId == "all") {
          where = {
            "toMerchantId": merchantId,
            "read_by": userId,
            "is_read": {[Op.Op.eq] :0}            
          }         
          let data = await Notification.findAll({
            where: where
          });
          for(let i=0;i<data.length;i++) {
            Notification.update({
              "is_read": 1,
            }, {
              where: {
                "toMerchantId": merchantId,
                "id": data[i].id
              },
            })
          }
          let result = await this.returnUpdatedCount(merchantId, userId);
          ResponseModule.respSuccess(req, res, result, [], []);
          // this.returnData(req, res, resolve, reject, null, result);         
        } else {
          Notification.update({
            "is_read": 1,
          }, {
            where: {
              "toMerchantId": merchantId,
              "id": notificationId
            },
          }).then(async (data) => {
            delete this.request.requestType;
            let result = await this.returnUpdatedCount(merchantId, userId);
            this.sendSocketRequest(req);
            this.returnData(req, res, resolve, reject, null, result);
          }).catch((err) => {
            delete this.request.requestType;
            this.returnData(req, res, resolve, reject, err, []);
          });
        }
      }
    })
  }

  returnUpdatedCount(merchantId, userId) {
    return  Notification.count({
        where: {
          "toMerchantId": merchantId,
          "read_by": userId,
          "is_read": {[Op.Op.eq] :0}
        }      
    });
  }
}

