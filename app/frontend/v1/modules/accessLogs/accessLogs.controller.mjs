/* eslint-disable max-len */
'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import {AccessLogs} from './accessLogs.model.mjs';
/**
 * A class that can return the number 10
 */
export default class AccessLogsController extends Common {
  /**
   *
   */
  constructor() {
    super(AccessLogs);
    this.request;
    this.response;
    this.index = this.index.bind(this);
    this.accessLog = this.accessLog.bind(this);
    this.errorLog = this.errorLog.bind(this);
  }
  /**
   * access log in db.
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  accessLog(req, res) {
    this.request = req;
    this.response = res;
    const url = this.request.protocol + '://' + this.request.headers.host + this.request.url;
    const method = (this.request.method) ? this.request.method : '';
    const ip = (this.request.ip) ? this.request.ip : '';
    const bodydata = (this.request.body) ? this.request.body : '';
    const responsedata = (this.request.responsedata)
      ? this.request.responsedata : '';
    const browser = (this.request.headers['user-agent'])
      ? this.request.headers['user-agent'] : '';
    this.request.body = {};
    this.request.body.data = {};
    this.request.body.ip = ip;
    this.request.body.url = url;
    this.request.body.action = method;
    this.request.body.browser = browser;
    this.request.body.data.request = JSON.stringify(bodydata);
    this.request.body.type = this.request.params.type;
    this.request.body.data.response = JSON.stringify(responsedata);
    this.request.body.data.olddata = responsedata.olddata;
    this.request.body.user_id = responsedata.user_id.toString();
    return new Promise((resolve, reject) => {
      super.create(this.request, this.response).then((data)=>{
        resolve(data);
      }).catch((err)=>{
        this.request.error = err;
        this.errorLog().then((data)=>{
          resolve(data);
        });
      });
    });
  }
  /**
   * error log in db.
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  errorLog(req, res) {
    this.request = req;
    this.response = res;
    const url = this.request.protocol + '://' + this.request.headers.host + this.request.url;
    const method = (this.request.method) ? this.request.method : '';
    const ip = (this.request.ip) ? this.request.ip : '';
    const bodydata = (this.request.body) ? this.request.body : '';
    const browser = (this.request.headers['user-agent'])
      ? this.request.headers['user-agent'] : '';

    this.request.body = {};
    this.request.body.data = {};
    this.request.body.ip = ip;
    this.request.body.url = url;
    this.request.body.action = method;
    this.request.body.browser = browser;
    this.request.body.data.request = JSON.stringify(bodydata);
    this.request.body.data.error = (this.request.error)
      ? JSON.stringify(this.request.error) : '';
    this.request.body.type = this.request.params.type;
    this.request.body.user_id = (this.request.payload)
      ? this.request.payload._id : '';
    return new Promise((resolve, reject) => {
      super.create(this.request, this.response).then((data)=>{
        resolve(data);
      }).catch((err)=>{
        reject(err);
      });
    });
  }
  /**
   * Retrieve and return all records based on where condition from the database.
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  index(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      let whereObj = {};
      // This condition special for dropdown data.
      if (this.request.body && this.request.body.selectedField &&
         Object.keys(this.request.body.selectedField).length > 0) {
        this.Modal.find(this.request.body.filter)
            .select(this.request.body.selectedField)
            .exec((err, data) => {
              this.returnData(req, res, resolve, reject, err, data);
            });
      } else {
        // Aggregation Function call in model
        if (this.request.reqArr == undefined &&
            typeof this.Modal.aggregateFunc === 'function') {
          this.request.reqArr = await this.Modal.aggregateFunc(this.request.body, this.request.headers, this.request.payload);
        }
        if (this.request.reqArr) {
          whereObj = this.request.reqArr;
          this.Modal.aggregate(whereObj).exec(async (err, data) => {
            if (data && data.length > 0 ) {
              whereObj= await whereObj.filter((element) => {
                if (element['$sort'] !== undefined ||
                  element['$skip'] !== undefined ||
                  element['$limit'] !== undefined ) {
                  return;
                } else {
                  return element;
                }
              });
              const group = {'$group': {
                _id: 1,
                count: {$sum: 1},
              }};
              whereObj.push(group);
              this.Modal.aggregate(whereObj).then((countData) => {
                this.request.totalcount = countData[0].count;
                this.returnData(req, res, resolve, reject, err, data);
              });
            } else {
              this.returnData(req, res, resolve, reject, err, data);
            }
          });
        } else {
          this.Modal.find().exec((err, data) => {
            this.returnData(req, res, resolve, reject, err, data);
          });
        }
      }
    });
  }
}
