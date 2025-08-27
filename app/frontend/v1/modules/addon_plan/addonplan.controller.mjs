'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import { PlanAddon } from './addon_plan/addonplan.model.mjs';
import { Addon } from '../addon/addon.model.mjs';
/**
 * A class that can return the number 10
 */
export default class PlanAddonController extends Common {
  constructor() {
    super(PlanAddon);
    this.viewPath = '../app/frontend/v1/view/pages/addonplan';
    this.index = this.index.bind(this);
    this.create = this.create.bind(this);
    this.view = this.view.bind(this);
  }
  /**
   * PlanAddon List
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  async index(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.requestType = 'return';
      this.request.body.filter = { 'parent': 0 };
      super.index(this.request, this.response).then(async (results) => {
        delete this.request.requestType;
        let resultData = results;
        let addon = await Addon.findAll({ where: { parent: 0 } });
        if (this.request.payload.userType === 2) {
          const promises = results.map(async (result) => {
            return result;
          })
          resultData = await Promise.all(promises);
        }
        this.returnData(req, res, resolve, reject, null, [resultData, addon]);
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
      const data = this.request.body;
      const addonplanCreateRecord = await PlanAddon.create({
        'planId': data.name,
        'addonId': data.addOnId,
      });
      await Promise.all(addonplanCreateRecord);
      this.returnData(req, res, resolve, reject, null, data);
    });
  }

  /**
   * @param  {object} req
   * @param  {object} res
   * Common Function for Create Record
   * @return {object} Promise
   */
  update(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      const durations = this.request.body.duration;
      const removedId = this.request.body.removedId;
      const data = this.request.body;
      const addonplanCreateRecordId = durations[0].id;
      const addonplanCreatePromise = durations.map(async (durationData) => {
        if (durationData.id) {
          await PlanAddon.update({
            'name': data.name,
            'description': data.description,
            'quotes': data.quotes,
            'users': data.users,
            'items': data.items,
            'leads': data.leads,
            'contacts': data.contacts,
            'status': data.status,
            'private': data.private,
            'duration': durationData.duration,
            'price': durationData.price,
            'parent': (addonplanCreateRecordId && addonplanCreateRecordId != durationData.id) ? addonplanCreateRecordId : 0
          }, { where: { id: durationData.id } });
          //arrPlanAddonCreatedRecordId.push(durationData.id);
        } else {
          await PlanAddon.create({
            'name': data.name,
            'description': data.description,
            'quotes': data.quotes,
            'users': data.users,
            'items': data.items,
            'leads': data.leads,
            'contacts': data.contacts,
            'status': data.status,
            'private': data.private,
            'duration': durationData.duration,
            'price': durationData.price,
            'parent': addonplanCreateRecordId
          });
          //arrPlanAddonCreatedRecordId.push(addonplanCreateRecord.id);
        }
        //addonplanCreateRecordId = addonplanCreateRecord.id;
      });
      await Promise.all(addonplanCreatePromise);
      if (removedId.length > 0) {
        await PlanAddon.destroy({ where: { id: removedId } });
      }
      this.returnData(req, res, resolve, reject, null, durations);
    });
  }

  /**
   * @param  {object} req
   * @param  {object} res
   * Common Function for Create Record
   * @return {object} Promise
   */
  view(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.requestType = 'return';
      this.request.body.filter = { 'parent': 0 };
      this.request.body.raw = true;
      super.view(this.request, this.response).then(async (results) => {
        delete this.request.requestType;
        const resultData = results;
        const childData = await PlanAddon.findAll({ where: { parent: resultData.id }, raw: true })
        // if(this.request.payload.userType === 2) {
        // }
        const durationValue = results.duration;
        const durationData = { duration: durationValue, price: results.price, id: resultData.id };
        resultData.duration = [];
        resultData.duration.push(durationData);
        const promises = childData.map(async (result) => {
          const durationValueS = result.duration;
          const durationDataS = { duration: durationValueS, price: result.price, id: result.id };
          resultData.duration.push(durationDataS);
          return result;
        })
        //resultData = await Promise.all(promises);
        await Promise.all(promises);
        this.returnData(req, res, resolve, reject, null, resultData);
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
  delete(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      const durations = this.request.body.duration;
      const addonplanData = await PlanAddon.findOne({ where: { id: this.request.params.id } });
      await PlanAddon.destroy({ where: { id: this.request.params.id } });
      await PlanAddon.destroy({ where: { parent: addonplanData.id } });
      this.returnData(req, res, resolve, reject, null, durations);
      //addonplanCreateRecordId = addonplanCreateRecord.id;
    });
  }
}
