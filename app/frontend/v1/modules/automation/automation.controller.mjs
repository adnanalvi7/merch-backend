'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import { MerchantUser } from '../merchantUser/merchantUser.model.mjs';
import { Automation } from './automation.model.mjs';
import { User } from '../user/user.model.mjs';
import { AutomationTypes } from './automationTypes.model.mjs';
import { AutomationProcessTypes } from './automationProcessTypes.model.mjs';
import Sequelize from 'sequelize';
import { AutomationUserRelation } from './automation_user_relation.model.mjs';
import { AutomationProcess } from './automationProcess.model.mjs';
import { MerchantUserRelation } from '../merchantUser/merchantUserRelation.model.mjs';
import { EmailTemplate } from '../user/emailtemplate.model.mjs';
import { EmailTemplateMerchantRelation } from './email_template_merchant_relation.model.mjs';
import { Activities } from './activities.model.mjs';
import { MainActivities } from './main_activity.model.mjs';
import { AutomationTriggers } from './automation_triggers.model.mjs';
import { Triggers } from './triggers.model.mjs';
import { MerchantDealStage } from '../merchantDealStage/merchantDealStage.model.mjs';
import { MerchantLeadDealTags } from './merchant_lead_deal_tags.model.mjs';
import sequelize from 'sequelize';
import { series } from 'async';
export default class AutomationController extends Common {
    constructor() {
        super(Automation);
        this.insertAutomation = this.insertAutomation.bind(this);
        this.getAutomation = this.getAutomation.bind(this);
        this.getUserList = this.getUserList.bind(this);
        this.getAllAutomation = this.getAllAutomation.bind(this);
        this.getAutomationTypes = this.getAutomationTypes.bind(this);
        this.getUserBySearch = this.getUserBySearch.bind(this);
        this.getProcessTypeList = this.getProcessTypeList.bind(this);
        this.addEditAutomationProcess = this.addEditAutomationProcess.bind(this);
        this.deleteprocess = this.deleteprocess.bind(this);
        this.getProcess = this.getProcess.bind(this);
        this.deleteAutomation = this.deleteAutomation.bind(this);
        this.getMerUserList = this.getMerUserList.bind(this);
        this.getAllUser = this.getAllUser.bind(this);
        this.getEmailTemplates = this.getEmailTemplates.bind(this);
        this.assignUser = this.assignUser.bind(this);
        this.insertEmailTemplate = this.insertEmailTemplate.bind(this);
        this.getActivity = this.getActivity.bind(this);
        this.getMainActivity = this.getMainActivity.bind(this);
        this.getMainTriggers = this.getMainTriggers.bind(this);
        this.getTriggers = this.getTriggers.bind(this);
    }
    insertAutomation(req, res) {
        return new Promise(async (resolve, reject) => {
            this.request = req;
            this.response = res;
            let name = this.request.body.automationdetails.name;
            let merchantId = this.request.body.merchantId;
            let type = this.request.body.automationdetails.type;
            let description = this.request.body.automationdetails.description;
            let assignUsers = this.request.body.assignUsers;
            let skipAssign = this.request.body.skipAssign;
            let automationId = req.body.automationId
            if (automationId) {
                let oldAssignUser = this.request.body.oldAssignUser;
                let newAssignArrUser = this.request.body.newAssignArrUser;
                Array.prototype.diff = function (a) {
                    return this.filter(function (i) { return a.indexOf(i) < 0; });
                };
                const newUsers = newAssignArrUser.diff(oldAssignUser);
                const deletedUsers = oldAssignUser.diff(newAssignArrUser);
                const result = await Automation.update({ "name": name, "merchantId": merchantId, "automationTypeId": type, "description": description }, { where: { id: automationId } });
                if(assignUsers){
                    if (deletedUsers) {
                        deletedUsers.forEach(async (element) => {
                            await AutomationUserRelation.destroy({
                                where: {
                                    user_id: element,
                                    automationId: automationId
                                },
                            });
                        });
                    }
                    if (newUsers) {
                        newUsers.forEach(async (element) => {
                            await AutomationUserRelation.create({ "merchant_id": merchantId, "automationId": automationId, "user_id": element, "status": 1 });
                        });
                    }
                }
                const data = {
                    "id": automationId
                }
                delete this.request.requestType;
                this.returnData(req, res, resolve, reject, null, data);
            } else {
                console.log(this.request.body);
                const results = await Automation.create({ "name": name, "merchantId": merchantId, "automationTypeId": type, "description": description });
                let insertAutomationId = results.id
                if (assignUsers && skipAssign) {
                    assignUsers.forEach(async (element) => {
                        await AutomationUserRelation.create({ "merchant_id": merchantId, "automationId": insertAutomationId, "user_id": element.id, "status": 1 });
                    });
                }
                if(this.request.body.automationProcess != null){
                    let processes = this.request.body.automationProcess
                    processes.forEach(async (element) => {
                        await AutomationProcess.create({ "automationId": insertAutomationId, "automationProcessTypeId": element.automationProcessTypeId, "process_order": element.process_order, "delay": element.delay, "action": element.action, "triggerId": element.triggerId, "deal_type": element.deal_type, "notes": element.notes, "emailTemplateId": element.emailTemplateId, "emailType": element.emailType, "stopAutomation": element.stopAutomation, "reminder_goals": element.reminder_goals, "reminder_description": element.reminder_description, "task_goals": element.task_goals, "task_description": element.task_description });
                    });
                }
                let data = {
                    'id': results.id
                }
                delete this.request.requestType;
                this.returnData(req, res, resolve, reject, null, data);
            }
        });
    }
    getUserBySearch(req, res) {
        return new Promise(async (resolve, reject) => {
            this.request = req;
            this.response = res;
            this.request.requestType = 'return';
            let search = req.body.search;
            let merchantIds = req.body.merchantId;
            const Op = Sequelize.Op;
            let serachParameter = [{ username: { [Op.like]: `%${search}%` } }, { email: { [Op.like]: `%${search}%` } }, { id: { [Op.like]: `%${search}%` } }]
            await MerchantUserRelation.findAll({
                where: {
                    merchantId: merchantIds,
                },
                include: {
                    model: MerchantUser,
                    where: {
                        [Op.or]: serachParameter,
                    }
                }
            })
                .then((result) => {
                    delete this.request.requestType;
                    this.returnData(req, res, resolve, reject, null, result);
                })
                .catch((error) => {
                    delete this.request.requestType;
                    this.returnData(req, res, resolve, reject, null, error);
                })
        });
    }
    getAutomation(req, res) {
        return new Promise(async (resolve, reject) => {
            this.request = req;
            this.response = res;
            if (req.params.id) {
                this.request.requestType = 'return';
                const query = {
                    where: {
                        id: req.params.id ? req.params.id : '',
                    }
                }
                query.include = [
                    { model: AutomationTypes }, { model: AutomationUserRelation, include: [MerchantUser] }, { model: AutomationProcess, include: [AutomationProcessTypes] }
                ];
                query.nest = true;
                Automation.findOne(query).then((data) => {
                    delete this.request.requestType;
                    this.returnData(req, res, resolve, reject, null, data);
                }).catch((err) => {
                    delete this.request.requestType;
                    this.returnData(req, res, resolve, reject, err, []);
                });
            }
        });
    }

    getUserList(req, res) {
        return new Promise(async (resolve, reject) => {
            this.request = req;
            this.response = res;
            this.request.body.nest = true;
            this.request.body.raw = false;
            this.request.requestType = 'return';
            const getInfo = await User.findAll();
            if (getInfo) {
                delete this.request.requestType;
                this.returnData(req, res, resolve, reject, null, getInfo);
            }
            else {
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

    getMerUserList(req, res) {
        return new Promise(async (resolve, reject) => {
            this.request = req;
            this.response = res;
            this.request.body.nest = true;
            this.request.body.raw = false;
            this.request.requestType = 'return';
            let merchantId = this.request.body.merchantId;
            const getInfo = await MerchantUserRelation.findAll({ where: { merchantId: merchantId }, include: [{ model: MerchantUser }] });
            if (getInfo) {
                delete this.request.requestType;
                this.returnData(req, res, resolve, reject, null, getInfo);
            }
            else {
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

    getAllAutomation(req, res) {
        return new Promise(async (resolve, reject) => {
            this.request = req;
            this.response = res;
            this.request.requestType = 'return';
            let merchantId = this.request.body.merchantId;
            let search = req.body.search;
            var offset = (this.request.body.page - 1) * this.request.body.limit;
            let condition = "";
            if (this.request.body.sortField == "Type") {
                condition = {
                    offset: offset, 
                    distinct: true,  
                    limit: Number(this.request.body.limit), 
                    where: { merchantId: merchantId }, 
                    include: [                        
                        { model: AutomationTypes }, 
                        { model: AutomationUserRelation, include: [{ model: MerchantUser }]}, 
                        { model: AutomationProcess, include: [AutomationProcessTypes] }
                    ]};
            } else {
                condition = {
                    offset: offset, 
                    order:[[this.request.body.sortFieldName ? this.request.body.sortFieldName : 'id', this.request.body.sortOrder]], 
                    distinct: true, 
                    limit: Number(this.request.body.limit), 
                    where: { merchantId: merchantId }, 
                    include: [                        
                        { model: AutomationTypes }, 
                        { model: AutomationUserRelation, include: [{ model: MerchantUser }] }, 
                        { model: AutomationProcess, include: [AutomationProcessTypes] }
                    ]
                };
            }

            if (this.request.body.search) {
                const Op = Sequelize.Op;
                condition = {offset: offset, order:[[this.request.body.sortFieldName,this.request.body.sortOrder]], distinct: true, limit: Number(this.request.body.limit), where: { merchantId: merchantId, name: { [Op.like]: `%${search}%` } }, include: [{ model: MerchantUser }],include: [{ model: AutomationTypes }, { model: AutomationUserRelation, include: [{ model: MerchantUser }] }, { model: AutomationProcess, include: [AutomationProcessTypes] }]};
            }
            
            const getInfo = await Automation.findAndCountAll(condition);
            if (getInfo) {
                delete this.request.requestType;
                req.totalcount = getInfo.count;
                this.returnData(req, res, resolve, reject, null, getInfo);
            }
            else {
                const customError = new Error('ValidationError');
                customError.name = 'ValidationError';
                customError.errors = [{
                    'field': 'field',
                    'path': 'field',
                    'message': 'Page not found.',
                }];
                delete this.request.requestType;
                this.returnData(req, res, resolve, reject, customError, {});
            }
        });
    }

    getAutomationTypes(req, res) {
        return new Promise(async (resolve, reject) => {
            const automatiotypes = await AutomationTypes.findAll();
            delete this.request.requestType;
            this.returnData(req, res, resolve, reject, null, automatiotypes);
        });
    }

    getProcessTypeList(req, res) {
        return new Promise(async (resolve, reject) => {
            this.request = req;
            this.response = res;
            this.request.requestType = 'return';

            const getInfo = await AutomationProcessTypes.findAll();
            if (getInfo) {
                delete this.request.requestType;
                this.returnData(req, res, resolve, reject, null, getInfo);
            }
            else {
                const customError = new Error('ValidationError');
                customError.name = 'ValidationError';
                customError.errors = [{
                    'field': 'field',
                    'path': 'field',
                    'message': 'Page not found.',
                }];
                delete this.request.requestType;
                this.returnData(req, res, resolve, reject, customError, {});
            }
        });
    }

    addEditAutomationProcess(req, res) {
        return new Promise(async (resolve, reject) => {
            this.request = req;
            this.response = res;
            this.request.requestType = 'return';
            let data;
            let query;
            const countProcess = await AutomationProcess.findAndCountAll({
                where: { automationId: this.request.body.automationId },
                order: [
                    ['process_order', 'ASC'],
                ],
            })
            if (this.request.body.isProcessAdd) {
                const condition = Boolean(countProcess.rows.find(x => x.process_order == this.request.body.process_order))
                let result;
                if (!condition) {
                    AutomationProcess.create(this.request.body).
                        then(async (data) => {
                            delete this.request.requestType;
                            if (data) {
                                result = {
                                    id: data.id,
                                    tempProcessOrder: this.request.body.process_order
                                }
                            }
                            this.returnData(req, res, resolve, reject, null, result);
                        });
                } else {
                    countProcess.rows.forEach(async process => {
                        if (process.process_order < this.request.body.process_order) {
                            query = {
                                where: {
                                    id: process.id
                                }
                            }
                            data = {
                                process_order: process.process_order
                            }
                        } else if (process.process_order >= this.request.body.process_order) {
                            query = {
                                where: {
                                    id: process.id
                                }
                            };
                            data = {
                                process_order: process.process_order + 1
                            }
                        }
                        await AutomationProcess.update(data, query);
                    })
                    AutomationProcess.create(this.request.body).
                        then(async (data) => {
                            delete this.request.requestType;
                            if (data) {
                                result = {
                                    id: data.id,
                                    tempProcessOrder: this.request.body.process_order
                                }
                            }
                            this.returnData(req, res, resolve, reject, null, result);
                        });
                }

            }
            if (this.request.body.isProcessEdit) {
                if (this.request.body.tempProcessOrder == this.request.body.process_order) {
                    query = {
                        where: {
                            id: this.request.body.processId
                        }
                    }
                    AutomationProcess.update(this.request.body, query).
                        then(async (data) => {
                            let result;
                            if (data) {
                                result = {
                                    id: this.request.body.processId,
                                    tempProcessOrder: this.request.body.process_order
                                }
                            }
                            delete this.request.requestType;
                            this.returnData(req, res, resolve, reject, null, result);
                        });
                } else {
                    if (this.request.body.tempProcessOrder < this.request.body.process_order) {
                        let dataArr = []
                        countProcess.rows.forEach(async process => {
                            if (process.process_order >= this.request.body.tempProcessOrder && process.process_order <= this.request.body.process_order) {
                                dataArr.push(process);
                            }
                        })
                        dataArr.forEach(async (item, index) => {
                            if (index == 0) {
                                query = {
                                    where: {
                                        id: item.id
                                    }
                                }
                                data = {
                                    process_order: this.request.body.process_order
                                }
                            } else {
                                query = {
                                    where: {
                                        id: item.id
                                    }
                                }
                                data = {
                                    process_order: item.process_order - 1
                                }
                            }
                            await AutomationProcess.update(data, query);
                        });

                    } else if (this.request.body.tempProcessOrder > this.request.body.process_order) {
                        let dataArr1 = []
                        countProcess.rows.forEach(async process => {
                            if (process.process_order >= this.request.body.process_order && process.process_order <= this.request.body.tempProcessOrder) {
                                dataArr1.push(process);
                            }
                        })
                        let length = dataArr1.length;
                        dataArr1.forEach(async (item, index) => {
                            if (index == length - 1) {
                                query = {
                                    where: {
                                        id: item.id
                                    }
                                }
                                data = {
                                    process_order: this.request.body.process_order
                                }
                            } else {
                                query = {
                                    where: {
                                        id: item.id
                                    }
                                }
                                data = {
                                    process_order: item.process_order + 1
                                }
                            }
                            await AutomationProcess.update(data, query);
                        });
                    }
                    delete this.request.requestType;
                    let result = {
                        id: this.request.body.processId,
                        tempProcessOrder: this.request.body.process_order
                    }
                    this.returnData(req, res, resolve, reject, null, result);
                }
            }
        });
    }

    deleteprocess(req, res) {
        return new Promise(async (resolve, reject) => {
            this.request = req;
            this.response = res;
            this.request.requestType = 'return';
            const autoProcess = await AutomationProcess.findOne({where: {id: this.request.params.id}});
            if (this.request.params.id) {
                const deleteData = this.request.body;
                await AutomationProcess.destroy({
                    where: {
                        id: this.request.params.id
                    },
                });
                await this.updateOrderProcess(autoProcess.automationId);
                delete this.request.requestType;
                this.returnData(req, res, resolve, reject, null, deleteData);
            }
            else {
                delete this.request.requestType;
                this.returnData(req, res, resolve, reject, null, null);
            }
        });
    }

    async updateOrderProcess(automationId) {
        const allProcess = await AutomationProcess.findAll({
            where: { automationId: automationId },
            order: [
                ['process_order', 'ASC'],
            ],
        });
        var newOrder = 1;
        allProcess.forEach(async process => {
            if (process.process_order != newOrder) {
                const query = {
                    where: {
                        id: process.id
                    }
                }
                const data = {
                    process_order: newOrder
                }
                newOrder++;
                await AutomationProcess.update(data, query);
            }
            newOrder++;
        });
    }
    getProcess(req, res) {
        return new Promise(async (resolve, reject) => {
            this.request = req;
            this.response = res;
            if (this.request.params.id) {
                this.request.requestType = 'return';
                const query = {
                    where: {
                        id: this.request.params.id ? this.request.params.id : '',
                    }
                }
                query.nest = true;
                AutomationProcess.findOne(query).then((data) => {
                    delete this.request.requestType;
                    this.returnData(req, res, resolve, reject, null, data);
                }).catch((err) => {
                    delete this.request.requestType;
                    this.returnData(req, res, resolve, reject, err, []);
                });
            }
        });
    }

    deleteAutomation(req, res) {
        return new Promise(async (resolve, reject) => {
            this.request = req;
            this.response = res;

            let id = this.request.params.id;

            if (id) {
                await AutomationUserRelation.destroy({
                    where: {
                        automationId: id
                    },
                });

                await AutomationProcess.destroy({
                    where: {
                        automationId: id
                    },
                });

                await Automation.destroy({
                    where: {
                        id: id
                    },
                }).then((data) => {
                    delete this.request.requestType;
                    let result = {
                        deleted: true
                    }
                    delete this.request.requestType;
                    this.returnData(req, res, resolve, reject, null, result);
                }).catch((err) => {
                    delete this.request.requestType;
                    this.returnData(req, res, resolve, reject, err, []);
                });
            }
        });
    }

    getAllUser(req, res){
        return new Promise(async (resolve, reject) => {
            this.request = req;
            this.response = res;
              var offset = (this.request.body.page - 1) * this.request.body.limit;
              const allUserList = await MerchantUserRelation.findAndCountAll({offset: offset, limit: Number(this.request.body.limit), where: {merchantId: this.request.body.merchant_id}, include: [{
                model: MerchantUser
              }]}).then(async (results) =>{
                delete this.request.requestType;
                req.totalcount = results.count;
                this.returnData(req, res, resolve, reject, null, results);
            }).catch((err) => {
                delete this.request.requestType;
                this.returnData(req, res, resolve, reject, err, []);
            });
          });
    }

    getEmailTemplates(req, res) {
        return new Promise(async (resolve, reject) => {
            this.request = req;
            this.response = res;
            this.request.requestType = 'return';
            let merchantId = this.request.body.merchantId;
            let search = req.body.search;
            let condition = { where: {merchant_id: merchantId}, include: [{ model: EmailTemplate }] };

            if (this.request.body.search) {
                const Op = Sequelize.Op;
                condition = { where: { merchant_id: merchantId }, include: [{ model: EmailTemplate, where: { title: { [Op.like]: `%${search}%` } }}] };
            }

            const emailtemplates = await EmailTemplateMerchantRelation.findAll(condition);
            delete this.request.requestType;
            this.returnData(req, res, resolve, reject, null, emailtemplates);
        });
    }

    assignUser(req, res) {
        return new Promise(async (resolve, reject) => {
            this.request = req;
            this.response = res;
            this.request.requestType = 'return';
            const detail = this.request.body;
            const AutoUserRelation = await AutomationUserRelation.findOne({where: {user_id: this.request.body.user_id, automationId: this.request.body.automationId, merchant_id: this.request.body.merchant_id,} })            
            if(AutoUserRelation){
                await AutomationUserRelation.destroy({
                    where: {
                        id: AutoUserRelation.id
                    },
                });
                this.request.body.id =AutoUserRelation.id;
                delete this.request.requestType;
                this.returnData(req, res, resolve, reject, null, detail);
            }
            else{
                this.request.body.status = 1;
                await AutomationUserRelation.create(this.request.body).then(async (results) =>{
                    delete this.request.requestType;
                    this.returnData(req, res, resolve, reject, null, results);
                }).catch((err) => {
                    delete this.request.requestType;
                    this.returnData(req, res, resolve, reject, err, []);
                });
            }
        });
    }

    insertEmailTemplate(req, res) {
        return new Promise(async (resolve, reject) => {
            this.request = req;
            this.response = res;
            this.request.requestType = 'return';
            let merchantId = this.request.body.merchantId;
            delete this.request.body.merchantId;
            EmailTemplate.create(this.request.body).then(async (data) => {
                if (data) {
                    let relationData = {
                        emailTemplate_id: data.id,
                        merchant_id: merchantId
                    }
                    EmailTemplateMerchantRelation.create(relationData).then(async (data) => {
                        // delete this.request.requestType;
                        // this.returnData(req, res, resolve, reject, null, data);
                    })
                }
                delete this.request.requestType;
                this.returnData(req, res, resolve, reject, null, data);
            }).catch((err) => {
                delete this.request.requestType;
                this.returnData(req, res, resolve, reject, err, []);
            });
        });
    }

    getActivity(req, res) {
        return new Promise(async (resolve, reject) => {
            this.request = req;
            this.response = res;
            this.request.requestType = 'return';
            Activities.findAll().then((data) => {
                delete this.request.requestType;
                this.returnData(req, res, resolve, reject, null, data);
            }).catch((err) => {
                delete this.request.requestType;
                this.returnData(req, res, resolve, reject, err, []);
            });
        });
    }

    getMainActivity(req, res) {
        return new Promise(async (resolve, reject) => {
            this.request = req;
            this.response = res;
            this.request.requestType = 'return';
            MainActivities.findAll().then((data) => {
                delete this.request.requestType;
                this.returnData(req, res, resolve, reject, null, data);
            }).catch((err) => {
                delete this.request.requestType;
                this.returnData(req, res, resolve, reject, err, []);
            });
        });
    }

    getMainTriggers(req, res) {
        return new Promise(async (resolve, reject) => {
            this.request = req;
            this.response = res;
            this.request.requestType = 'return';
            AutomationTriggers.findAll().then((data) => {
                delete this.request.requestType;
                this.returnData(req, res, resolve, reject, null, data);
            }).catch((err) => {
                delete this.request.requestType;
                this.returnData(req, res, resolve, reject, err, []);
            });
        });
    }

    getTriggers(req, res) {
        return new Promise(async (resolve, reject) => {
            this.request = req;
            this.response = res;
            this.request.requestType = 'return';
            let merchantId = this.request.body.merchantId;
            await Triggers.findAll({raw:true, where: {automation_trigger_id: this.request.body.automation_trigger_id}}).then(async (triggerData) => {
                if (triggerData) {
                    await triggerData.forEach(async (trigger) => {
                        if (trigger.data) {
                            let triggerJson = JSON.parse(trigger.data)
                            await triggerJson.forEach(async (trigger1) => {
                                if (trigger1.ID == 'Stage') {
                                    await MerchantDealStage.findAll({ raw: true, where: { merchant_id: merchantId } }).then(async (data) => {
                                        let value = []
                                        data.forEach((trigger) => {
                                            value.push(trigger.name)
                                        })
                                        let resultString = value.join(',');
                                        trigger1.Value = resultString;
                                    })                               
                                }
                                else if (trigger1.ID == 'Member') {
                                    await MerchantUser.findAll({ raw: true, where: { merchant_id: merchantId } }).then(async (data) => {
                                        let value = []
                                        data.forEach((trigger) => {
                                            value.push(trigger.fname + ' ' + trigger.lname)
                                        })
                                        let resultString = value.join(',');
                                        trigger1.Value = resultString;
                                    })                               
                                }
                                else if (trigger1.ID == 'Tag') {
                                    await MerchantLeadDealTags.findAll({ raw: true }).then(async (data) => {
                                        let value = []
                                        data.forEach((trigger) => {
                                            value.push(trigger.name)
                                        })
                                        let resultString = value.join(',');
                                        trigger1.Value = resultString;
                                    })                               
                                }
                                let triggerDataString = JSON.stringify(triggerJson);
                                trigger.data = triggerDataString;
                            });
                        } 
                    });
                    setTimeout(() => {
                        delete this.request.requestType;
                        this.returnData(req, res, resolve, reject, null, triggerData);
                    }, 1000);
                }
            }).catch((err) => {
                delete this.request.requestType;
                this.returnData(req, res, resolve, reject, err, []);
            });
        });
    }

}