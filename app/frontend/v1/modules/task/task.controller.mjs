'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import { MerchantUser } from '../merchantUser/merchantUser.model.mjs';
import { SubTask } from './sub_task.model.mjs';
import { TaskUser } from './task_user.model.mjs';
import { TaskCustomer } from './task_customer.model.mjs';
import { TaskStatus } from './task_status_user.model.mjs';
import { Task } from './task.model.mjs';
import Op from 'sequelize'
import Sequelize from 'sequelize'
import * as ResponseModule from '../../common/services/response.mjs';
import { TaskType } from '../taskType/tasktype.model.mjs';
import moment from 'moment';
import { MerchantCustomer } from '../merchantCustomer/merchantCustomer.model.mjs';
import { Merchant } from '../merchant/merchant.model.mjs';
import MerchantCustomerController from '../merchantCustomer/merchantCustomer.controller.mjs';

import TimeAgo from 'javascript-time-ago'
// English.
import en from 'javascript-time-ago/locale/en'
import { Notification } from '../notification/notification.model.mjs';

TimeAgo.addDefaultLocale(en)
/**
 * A class that can return the number 10
 */
export default class TaskController extends Common {
  constructor() {
    super(Task);
    this.index = this.index.bind(this);
    this.create = this.create.bind(this);
    this.update = this.update.bind(this);
    this.statusUpdate = this.statusUpdate.bind(this);
    this.view = this.view.bind(this);
    this.delete = this.delete.bind(this);
    this.addTaskStatus = this.addTaskStatus.bind(this);
    this.updateTaskStatus = this.updateTaskStatus.bind(this);
    this.getTaskStatus = this.getTaskStatus.bind(this);
    this.deleteTaskStatus = this.deleteTaskStatus.bind(this);
    this.editTaskStatus = this.editTaskStatus.bind(this);
    this.editTaskStatusOrder = this.editTaskStatusOrder.bind(this);
    this.taskReminders = this.taskReminders.bind(this);
    this.viewPath = '../app/frontend/v1/view/pages/task';
    this.merchantCustomerController = new MerchantCustomerController();
  }


  /**
   * Task List
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  index(req, res) {
    return new Promise(async (resolve, reject) => {
   
      Task.hasMany(SubTask);
      Task.belongsTo(TaskType);
      Task.hasMany(TaskCustomer);
      TaskCustomer.belongsTo(MerchantCustomer);

      let duration = {};
      duration[15] = { id: 15, name: "15 min"};
      duration[30] = { id: 15, name: "30 min"};
      duration[45] = { id: 15, name: "45 min"};
      duration[60] = { id: 15, name: "1 Hour"};
      duration[90] = { id: 15, name: "1.5 Hours"};
      duration[120] = { id: 15, name: "2 Hours"};
      duration[180] = { id: 15, name: "3 Hours"};
      duration[360] = { id: 15, name: "6 Hours"};
      duration[720] = { id: 15, name: "12 Hours"};
      duration[1440] = { id: 15, name: "24 Hours"};

      req.body.include = [
        // { model: SubTask, attributes: ['id', 'name', 'description'] },
        { model: MerchantUser, attributes: ['id', 'email', 'fname', 'lname', 'profile_pic'], through: { attributes: [] }, },
        { model: TaskStatus },
        { model: TaskType },
        // { model: TaskCustomer, include: [MerchantCustomer] },
        { model: TaskCustomer},
        { model: TaskUser, attributes: ['id']}
      ];
      req.body.sortField = 'id';
      req.body.sortOrder = 'desc';
      const userId = req.payload.id;
      
      if(req.body.merchantCustomerId) {
        const taskCustomers = await TaskCustomer.findAll({where: {merchantCustomerId: req.body.merchantCustomerId}});
        let merchantTaskIds = [];
        for (let i = 0; i < taskCustomers.length; i++) {
          merchantTaskIds.push(taskCustomers[i].taskId);
        }
        // req.body.where = { 
        //   id: {[Op.Op.in]: merchantTaskIds},
        //   merchantId: req.merchantId, 
        //   [Op.Op.or]: [
        //     // { 'created_by': userId },
        //     Sequelize.where(Sequelize.col('tasks_users.user_id'), {
        //       [Op.Op.eq]: userId
        //     })
        //   ]
        // };
        req.body.where = { id: {[Op.Op.in]: merchantTaskIds }};
      } else {
        
        req.body.where = { 
          merchantId: req.merchantId, 
          [Op.Op.or]: [
            { 'created_by': userId },
            Sequelize.where(Sequelize.col('tasks_users.user_id'), {
              [Op.Op.eq]: userId
            })
          ]
        };
      }
      if (req.body.reminder_start_date) {
        if (req.body.reminder_start_date && req.body.reminder_end_date) {
           req.body.where["due_date"] = {
            [Op.Op.gte]: new Date(req.body.reminder_start_date),
            [Op.Op.lte]: new Date(req.body.reminder_end_date)
          };  
        }
      }
      req.body.where["mark_as_completed"] = 0;
      req.body.where["task_or_reminder"] ={ [Op.Op.or]: [
        {[Op.Op.eq]: 0},
        {[Op.Op.eq]: 1}
      ]};
      req.body.where["mark_as_cancel"] = { [Op.Op.or]: [
        {[Op.Op.eq]: null},
        {[Op.Op.eq]: 0}
      ]};
      if(req.body && req.body.hasOwnProperty("status")){
        req.body.where["deleted_at"] ={ [Op.Op.eq]: null}
          req.body.where["status"]=req.body.status || 1;
          delete req.body.status
      } else if(req.body && req.body.hasOwnProperty("mark_as_completed")){
          delete req.body.where.mark_as_completed;
          delete req.body.where.mark_as_cancel;
          req.body.where["deleted_at"] ={ [Op.Op.eq]: null};
          req.body.where.status = [0,1,2,3];
          req.body.where[Op.Op.or] = {
            "mark_as_completed": req.body.mark_as_completed,
            "mark_as_cancel": 1,
            "status": 2
          }         
      } else{
        req.body.where["deleted_at"] ={ [Op.Op.eq]: null}
      }

      req.body.rawNest = true;

      req.requestType = 'return';
      let response = {};
      let reminders = {};      
      response['Tasks'] = [];
      response['Not Assigned'] = [];
      // let defaultCompleted = false;
      const arrTaskStatus = await TaskStatus.findAll({where: {merchantId: req.merchantId, status: [0, 1]}, order: [['order', 'asc']]})
      const taskPromises = arrTaskStatus.map(async (result) => {   
        const statusName = result.name;
        response[statusName] = [];        
      });
      await Promise.all(taskPromises);

      if(req.body.merchantCustomerId) {
        const arrTaskTypes = await TaskType.findAll({where: {merchantId: req.merchantId, status: [0, 1]}, order: [['type_title', 'asc']]})
        const taskTypePromises = arrTaskTypes.map(async (result) => {   
          const statusName = result.type_title;
          response['type-'+statusName] = [];        
        });
        await Promise.all(taskTypePromises);
      }
      
      response['high'] = [];
      response['medium'] = [];
      response['low'] = [];

      // this.addPeopleToEncharge({
      //   "user": {
      //     "userId": req.merchantId,
      //     "LastActiveAt": moment().format(),              
      //   },       
      // });
      req.body.where['merchantId'] = req.merchantId;   
      let arrMerchantCustomer = [];
      let arrCreatedByMerchantUsers = [];
      let merchCust = {};
      let merchUser = {};
      const merchantData  = await Merchant.findOne({ where: { id: req.merchantId } });
      super.index(req, res).then(async (results) => {
        let todayDate = moment(new Date()).format('YYYY-MM-DD');
        let visitedModules = {};
        let firstTime = false;        
        if(merchantData?.visited_modules) {
          visitedModules = JSON.parse(merchantData.visited_modules);
          if(!visitedModules.task) {
            firstTime = true;
            visitedModules.task = '1';            
          } else {
            firstTime = false;
          }
        } else {
          visitedModules.task = '1';
          firstTime = true;
        }
        if(firstTime) {
          this.addPeopleToEncharge({
            "user": {
              "userId": req.merchantId + '-' + req.payload.id,
              "TaskVisited": 'true'
            },
          });          
          await Merchant.update({'visited_modules': JSON.stringify(visitedModules)},{ where: { id: req.merchantId } });
        }     
        // const promises = results.map(async (resultData) => { 
        for(let l = 0; l < results.length; l++) {          
          const resultData = results[l];
          const result =  resultData.toJSON();
          // const createdByUser = await MerchantUser.findOne({where: {id: result.created_by}});
          // result.created_user = createdByUser;
          arrCreatedByMerchantUsers.push(result.created_by);

          // let createdByUser;
          // if(result.created_by) {
          //   if(!merchUser[result.created_by]) {
          //     createdByUser = await MerchantUser.findOne({where: {id: result.created_by}});
          //     if(createdByUser) {
          //       merchUser[createdByUser.id] = createdByUser;
          //     }              
          //   } else {
          //     createdByUser = merchUser[result.created_by];
          //   }
          //   result.created_user = createdByUser;   
          // }

          // if(result.tasks_customers) {
          //   for(let j = 0;j < result.tasks_customers.length; j++) {                            
          //     let mcId = result.tasks_customers[j].merchantCustomerId;              
          //     let merchantC;
          //     if(!merchCust[mcId]) {
          //       merchantC = await MerchantCustomer.findOne({where: {id: mcId}});
          //       merchCust[mcId] = merchantC;
          //     } else {
          //       merchantC = merchCust[mcId];
          //     }
          //     result.tasks_customers[j]['merchant_customer'] = {};
          //     result.tasks_customers[j]['merchant_customer'] = merchantC;
          //   } 
          // }

          if(result.tasks_customers) {
            for(let j = 0;j < result.tasks_customers.length; j++) {   
              arrMerchantCustomer.push(result.tasks_customers[j].merchantCustomerId);
            }
          }

          let statusName = 'Not Assigned';
          // if(result.task_status == -1) {
          //   statusName = 'Completed (Default)';            
          // }
          if(result.tasks_status) {
            statusName = result.tasks_status.name;
          }
          
          if(response[statusName]) {
            if(result.reminder == null && result.task_or_reminder != 1) {
              response[statusName].push(result);
            }
          } else {            
            if(result.reminder == null && result.task_or_reminder != 1) {
              response['Not Assigned'].push(result);
            }
  
          }
          if(req.body.merchantCustomerId) {
            if(result?.task_type?.type_title) {
              response['type-'+result?.task_type?.type_title].push(result);
            }
          }
          if(result.reminder == null && result.task_or_reminder != 1) {
            response['Tasks'].push(result); 
          }

          if(result.task_or_reminder == 1) {
            // const uniqueId = result.id + '-' + todayDate + '-' +req.payload.id
            // const findNotification = await Notification.findOne({ where: { description: {[Op.Op.like]: '%'+uniqueId+'%'}}});
            // let reminderRead = false;
            // if(findNotification && findNotification.is_read == 1) {
            //   reminderRead = true;
            // }
            if(result.task_or_reminder == 1) {
              let createdByUserData = await MerchantUser.findOne({where: {id: result.created_by}});
              const outputObj = {};
              outputObj["id"] = result.id;
              outputObj["calender_show_date"] = result.reminder_date;     
              outputObj["occurrence"] = result.occurrence;      
              outputObj["display_time"] = result.reminder_time;
              outputObj["reminder_time"] = result.reminder_time ? moment(new Date()).format('YYYY-MM-DD') + " " +result.reminder_time : '';
              outputObj["duration"] = result.duration ? duration[result.duration] : '';                
              outputObj['name'] = result.name;
              outputObj['priority'] = result.priority;            
              outputObj['hide'] = 0;
              outputObj['uniqueId'] = ''; 
              outputObj['description'] =result?.description;      
              outputObj['created_user'] = createdByUserData;
              outputObj['parent_id'] = result?.parent_id; 
                              
              if (reminders[result.reminder_date] === undefined) {
                reminders[result.reminder_date] = [];
                reminders[result.reminder_date].push(outputObj);
              } else {
                reminders[result.reminder_date].push(outputObj);
              }
            }
          }
            
          if (req.body.reminder_start_date || req.body.reminder_start_date) {
            const dateAfterYear = new Date();
              const startDate = new Date(req.body.reminder_start_date);
              const endDate = new Date(req.body.reminder_end_date);
              let currentDateToday = moment(req.body.reminder_start_date ? req.body.reminder_start_date : new Date()).format('YYYY-MM-DD')
           
              


            dateAfterYear.setDate(dateAfterYear.getDate() + 365);
            const dateAfterYearFormated = dateAfterYear.toISOString().substr(0,10);            
            const dueDate = result.due_date ? result.due_date : dateAfterYearFormated;
            if(dueDate) {
              if(result.reminder == 1 || !result.reminder) {
                const reminder_date = result.reminder_date ? result.reminder_date : currentDateToday;
                //If reminder date exist then compare today with reminder_date for Once
                // new Date(currentDateToday) <= new Date(toDueDateToday)
                if(reminder_date >= startDate && reminder_date <= endDate){
                  const outputObj = {};
                  outputObj["calender_show_date"] = reminder_date;   
                  outputObj["occurrence"] = result.occurrence;             
                  outputObj["reminder_time"] = result.reminder_time ? moment(new Date()).format('YYYY-MM-DD') + " " +result.reminder_time : '';
                  outputObj["duration"] = result.duration ? duration[result.duration] : '';
                  outputObj['id'] = result.id;
                  outputObj['name'] = result.name;
                  outputObj['priority'] = result.priority; 
                  outputObj['description'] =result?.description;      

                  if(
                    (reminder_date >= req.body.reminder_start_date || !req.body.reminder_start_date) &&
                    (reminder_date <= req.body.reminder_end_date || !req.body.reminder_end_date)
                  ) {                  
                    if (reminders[reminder_date] === undefined) {
                      reminders[reminder_date] = [];
                      reminders[reminder_date].push(outputObj);
                    } else {                    
                      reminders[reminder_date].push(outputObj);
                    }
                  }
                } 
               }
              }
              if(result.reminder == 2) {
                const reminder_date = result.reminder_date ? result.reminder_date : currentDateToday;
                //If reminder is 2 means Daily :: We show daily till due date.
                let toDueDateToday = moment(dueDate).format('YYYY-MM-DD');              
                let oned = 24 * 60 * 60 * 1000;
                let totalDaysCount = Math.ceil((new Date(toDueDateToday) - new Date(reminder_date)) / oned); 
                if(result.occurrence) {
                  totalDaysCount = result.occurrence;                
                }
                if(totalDaysCount >= 0) {
                  for(let d=0;d<=totalDaysCount;d++) {
                    const reminderDate = new Date(reminder_date);
                    reminderDate.setDate(reminderDate.getDate() + d);
                    const dateFormated = reminderDate.toISOString().substr(0,10);
                    if(dateFormated >= currentDateToday) {
                      const outputObj = {};
                      outputObj["calender_show_date"] = dateFormated;
                      outputObj["occurrence"] = result.occurrence;
                      outputObj["reminder_time"] = result.reminder_time ? moment(new Date()).format('YYYY-MM-DD') + " " +result.reminder_time : '';
                      outputObj["duration"] = result.duration ? duration[result.duration] : '';
                      outputObj['id'] = result.id;
                      outputObj['name'] = result.name;
                      outputObj['priority'] = result.priority;
                      outputObj['description'] =result?.description;      

                      if(
                        (dateFormated >= req.body.reminder_start_date || !req.body.reminder_start_date) && 
                        (dateFormated <= req.body.reminder_end_date || !req.body.reminder_end_date)
                      ) {
                        if (reminders[dateFormated] === undefined) {
                          reminders[dateFormated] = [];
                          reminders[dateFormated].push(outputObj);
                        } else {
                          reminders[dateFormated].push(outputObj);
                        }
                      }
                    }
                  }
                }
              }
              if(result.reminder == 3) {
                const reminder_date = result.reminder_date ? result.reminder_date : currentDateToday;
                //If reminder is 3 means Weekly :: We show weekly MONDAY till due date.
                let oned = 24 * 60 * 60 * 1000;
                let toDueDateToday = moment(dueDate).format('YYYY-MM-DD');              
                let totalDaysCount = Math.ceil((new Date(toDueDateToday) - new Date(reminder_date)) / oned);
                if(result.occurrence) {
                  totalDaysCount = (result.occurrence*7)-1;
                }
                if(totalDaysCount >= 0) {
                  for(let d=0;d<=totalDaysCount;d = d + 7) {
                    const reminderDate = new Date(reminder_date);
                    reminderDate.setDate(reminderDate.getDate() + d);
                    const dateFormated = reminderDate.toISOString().substr(0,10);      
                    if(dateFormated >= currentDateToday) {
                      const outputObj = {};
                      outputObj["calender_show_date"] = dateFormated;
                      outputObj["occurrence"] = result.occurrence;
                      outputObj["reminder_time"] = result.reminder_time ? moment(new Date()).format('YYYY-MM-DD') + " " +result.reminder_time : '';
                      outputObj["duration"] = result.duration ? duration[result.duration] : '';
                      outputObj['id'] = result.id;
                      outputObj['name'] = result.name;
                      outputObj['priority'] = result.priority;
                      outputObj['description'] =result?.description;      

                      if(
                        (dateFormated >= req.body.reminder_start_date || !req.body.reminder_start_date) && 
                        (dateFormated <= req.body.reminder_end_date || !req.body.reminder_end_date)
                      ) {
                        if (reminders[dateFormated] === undefined) {
                          reminders[dateFormated] = [];
                          reminders[dateFormated].push(outputObj);
                        } else {
                          reminders[dateFormated].push(outputObj);
                        }
                      }
                    }
                  }
                }
              }

              if(result.reminder == 4) {
                //If reminder is 4 means Monthly :: We show 1st Day every month till due date.
                let oned = 24 * 60 * 60 * 1000;
                let toDueDateToday = moment(dueDate).format('YYYY-MM-DD');
                let totalMonthsCount = Math.ceil(Math.ceil((new Date(toDueDateToday) - new Date(reminder_date)) / oned) / 31);              
                if(result.occurrence) {
                  totalMonthsCount = (result.occurrence - 1);
                }
                const monthDate = new Date(reminder_date).getDate();
                if(totalMonthsCount >= 0) {
                  let oldDate = '';
                  for(let d=0;d<=totalMonthsCount;d++) {
                    const reminderDate = new Date(reminder_date);                  
                    reminderDate.setMonth(reminderDate.getMonth() + d);
                    reminderDate.setDate(monthDate);
                    const dateFormated = reminderDate.toISOString().substr(0,10);
                    if(dateFormated >= currentDateToday && dateFormated <= toDueDateToday && oldDate != dateFormated) {
                      const outputObj = {};
                      outputObj["calender_show_date"] = dateFormated;
                      outputObj["occurrence"] = result.occurrence;
                      outputObj["reminder_time"] = result.reminder_time ?  moment(new Date()).format('YYYY-MM-DD') + " " +result.reminder_time : '';                    
                      outputObj["duration"] = result.duration ? duration[result.duration] : '';
                      outputObj['id'] = result.id;
                      outputObj['name'] = result.name;
                      outputObj['priority'] = result.priority;
                      outputObj['description'] =result?.description;      

                      if(
                        (dateFormated >= req.body.reminder_start_date || !req.body.reminder_start_date) && 
                        (dateFormated <= req.body.reminder_end_date || !req.body.reminder_end_date)
                      ) {
                        if (reminders[dateFormated] === undefined) {
                          reminders[dateFormated] = [];
                          reminders[dateFormated].push(outputObj);
                        } else {
                          reminders[dateFormated].push(outputObj);
                        }
                      }
                    }
                    oldDate = dateFormated;
                  }
                }
          }
          }
          
     
          
          if(result.priority == 3) {
            response['high'].push(result);
          }
          if(result.priority == 2) {
            response['medium'].push(result);
          }
          if(result.priority == 1) {
            response['low'].push(result);
          }
        };
        // await Promise.all(promises);
        delete req.requestType;  
        // this.returnData(req, res, resolve, reject, null, response);
        let sortedDate = [];        
        Object.keys(reminders).sort().reverse().forEach((key)=> {      
            sortedDate.push(key);            
        });
        
        if(arrMerchantCustomer) {
          let merchCustData = await MerchantCustomer.findAll({where: {id: arrMerchantCustomer}}); 
          for(let k = 0;k < merchCustData.length;k++) {  
            let s = merchCustData[k].toJSON();
            if(!merchCust[s.id]) {
              merchCust[s.id] = s;
            }            
          }
        }
        if(arrCreatedByMerchantUsers) {
          let createdByUserData = await MerchantUser.findAll({where: {id: arrCreatedByMerchantUsers}});
          for(let k = 0;k < createdByUserData.length;k++) {        
            let s = createdByUserData[k].toJSON();
            if(!merchUser[s.id]) {
              merchUser[s.id] = s;
            }
          }
        }

        Object.keys(response).forEach(async (key)=> {      
          for(let k =0;k < response[key].length; k++) {
            let createdByUser;
            let cretedBy = response[key][k].created_by;
            if(cretedBy) {
              createdByUser = merchUser[cretedBy];              
              response[key][k].created_user = createdByUser;   
            }

            let taskCustomers = response[key][k].tasks_customers;
            if(taskCustomers) {
              for(let j = 0;j < taskCustomers.length; j++) {                            
                let mcId = taskCustomers[j].merchantCustomerId;
                const merchantC = merchCust[mcId];                  
                response[key][k].tasks_customers[j]['merchant_customer'] = {};
                response[key][k].tasks_customers[j]['merchant_customer'] = merchantC;
              } 
            }
          }
        });

         // result.created_user = createdByUser;
        ResponseModule.respSuccess(req, res, response, null, reminders, {'fun': 'index', 'sortedDate': sortedDate});
      }).catch((err) => {
        delete req.requestType;
        console.log(err,'<<<err');
        this.returnData(req, res, resolve, reject, err, []);
      });
    });
  }

  /**
   * Task List
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  taskReminders(req, res) {
    return new Promise(async (resolve, reject) => {
   
      Task.hasMany(SubTask);
      Task.belongsTo(TaskType);
      Task.hasMany(TaskCustomer);
      TaskCustomer.belongsTo(MerchantCustomer);
      let todayDate = moment(new Date()).format('YYYY-MM-DD');

      let duration = {};
      duration[15] = { id: 15, name: "15 min"};
      duration[30] = { id: 15, name: "30 min"};
      duration[45] = { id: 15, name: "45 min"};
      duration[60] = { id: 15, name: "1 Hour"};
      duration[90] = { id: 15, name: "1.5 Hours"};
      duration[120] = { id: 15, name: "2 Hours"};
      duration[180] = { id: 15, name: "3 Hours"};
      duration[360] = { id: 15, name: "6 Hours"};
      duration[720] = { id: 15, name: "12 Hours"};
      duration[1440] = { id: 15, name: "24 Hours"};

      req.body.include = [
        // { model: SubTask, attributes: ['id', 'name', 'description'] },
        { model: TaskUser, attributes: ['id']},
        { model: TaskCustomer, include: [MerchantCustomer] },
      ];
      req.body.sortField = 'due_date';
      req.body.sortOrder = 'asc';
      const userId = req.payload.id;
      
      if(req.body.viewAll) {
        req.body.where = { 
          merchantId: req.merchantId,             
          [Op.Op.or]: [
            // { 'created_by': userId },
            Sequelize.where(Sequelize.col('tasks_users.user_id'), {
              [Op.Op.eq]: userId
            })
          ]
        }; 
      } else {
        req.body.where = { 
          merchantId: req.merchantId, 
          read_by: { [Op.Op.or]: { [Op.Op.notLike] : '%'+req.payload.id+'%', [Op.Op.eq]: null}},
          [Op.Op.or]: [
            // { 'created_by': userId },
            Sequelize.where(Sequelize.col('tasks_users.user_id'), {
              [Op.Op.eq]: userId
            })
          ]
        };
      }
      req.body.where["mark_as_completed"] = 0;      
      req.body.where["task_or_reminder"] ={ [Op.Op.or]: [        
        {[Op.Op.eq]: 1}
      ]};
      req.body.where["mark_as_cancel"] = { [Op.Op.or]: [
        {[Op.Op.eq]: null},
        {[Op.Op.eq]: 0}
      ]};
      req.body.where["due_date"] = Sequelize.literal("due_date <= '" + req.headers.clientdate + "'");
      req.body.where["deleted_at"] ={ [Op.Op.eq]: null}
     
      req.body.rawNest = true;
      req.requestType = 'return';
      let response = {};
      let reminders = {};            
      const clientDate = req.headers.clientdate;
      // const timeAgo = new TimeAgo('en-US');
      super.index(req, res).then(async (results) => {
        const promises = results.map(async (resultData) => {
          const result =  resultData.toJSON();                    
          const uniqueId = result.id + '-' + todayDate + '-' +req.payload.id
          const findNotification = await Notification.findOne({ where: { description: {[Op.Op.like]: '%'+uniqueId+'%'}}});
          let reminderRead = false;
          if(findNotification && findNotification.is_read == 1) {
            reminderRead = true;
          }
          if(result.task_or_reminder == 1 && !reminderRead) {
            const outputObj = {};
            outputObj["id"] = result.id;
            outputObj["calender_show_date"] = result.reminder_date;     
            outputObj["occurrence"] = result.occurrence;      
            outputObj["display_time"] = result.reminder_time;
            outputObj["reminder_time"] = result.reminder_time ? moment(new Date()).format('YYYY-MM-DD') + " " +result.reminder_time : '';
            outputObj["duration"] = result.duration ? duration[result.duration] : '';                
            outputObj['name'] = result.name;
            outputObj['priority'] = result.priority;            
            outputObj['hide'] = 0;
            outputObj['uniqueId'] = uniqueId;
            outputObj['parent_id'] = result?.parent_id; 
                           
            if (reminders[clientDate] === undefined) {
              reminders[clientDate] = [];
              reminders[clientDate].push(outputObj);
            } else {
              reminders[clientDate].push(outputObj);
            }
          }
        });
        await Promise.all(promises);
        delete req.requestType;      
        // const todayDataFormatted = moment(new Date()).format('YYYY-MM-DD');
        // const pendingNotifications = await Notification.findAll({where: {read_by: req.payload.id, is_read: 0, notification_date: {[Op.Op.lt]: todayDataFormatted } }});
        // if(pendingNotifications) {
        //   for(let z = 0; z < pendingNotifications.length; z++) {
        //     let reminderObj = pendingNotifications[z];
        //     if(reminderObj.module == 'reminder') {
        //       let outputObj = JSON.parse(reminderObj.description);            
        //       outputObj.past = 1;
        //       if (reminders[todayDataFormatted] === undefined) {
        //         reminders[todayDataFormatted] = [];
        //         reminders[todayDataFormatted].push(outputObj);
        //       } else {
        //         reminders[todayDataFormatted].push(outputObj);
        //       }
        //     }           
        //   }
        // }
        // this.returnData(req, res, resolve, reject, null, response);

        ResponseModule.respSuccess(req, res, response, null, reminders, {'fun': 'taskreminder'});
      }).catch((err) => {
        delete req.requestType;
        this.returnData(req, res, resolve, reject, err, []);
      });
    });
  }

  async insertNotificationRecord(req, result, outputObj, isTask = false) {
    try {
      outputObj.uniqueId = result.id + '-' + outputObj.calender_show_date + '-' +req.payload.id;
      let findNotification;
      if(isTask == true) {        
        findNotification = await Notification.findOne({ where: { moduleId: result.id, module: 'task', read_by: req.payload.id}});        
      } else {
        findNotification = await Notification.findOne({ where: { description: {[Op.Op.like]: '%'+outputObj.uniqueId+'%'}}});
      }      
      if(!findNotification) {
        await Notification.create({
          "module": isTask ? 'task' : 'reminder',
          "description": isTask ? outputObj.customer : JSON.stringify(outputObj),
          "moduleId": isTask ? result.id : null,
          "toMerchantId" : req.headers.merchantid,
          "is_read": 0,
          "read_by": req.payload.id,
          "notification_date": outputObj.calender_show_date
        });     
      }
    } catch (err) {
      // console.log(err);
    }
  }
  /**
   * Task InsertzA
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  create(req, res) {
    return new Promise(async (resolve, reject) => {
      // req.body.include = ['tasks_users', 'sub_tasks'];      
      req.requestType = 'return';
      let insertedReminders;
      console.log('>>>>>>>>>>>>>>>>>>>>>>>> HERE <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<')

      if(req.body.task_or_reminder == 1) {
        const reminderSelectedDate = moment(req.body.reminder_date ? req.body.reminder_date : new Date()).format('YYYY-MM-DD');
        const generateTasks = async () => {
               let resultData = [];
                //Once
                if(req.body.reminder == 1 || !req.body.reminder) {
                  req.body.reminder_date = reminderSelectedDate;
                  req.body.due_date = reminderSelectedDate;
                  await Task.create(req.body).then(async (data) => {
                    await Task.update({'parent_id': data.id}, {where: {id: data.id}});
                    resultData.push(data);
                    await this.insertTaskReminderCustomers(req, data);
                  });
                }
                //Daily
                if(req.body.reminder == 2) {
                  req.body.occurrence = req.body.occurrence ? req.body.occurrence : 1;
                  let parentId = '';
                  for(let i = 0;i < req.body.occurrence; i++) {
                    const reminderDate = new Date(reminderSelectedDate);
                    reminderDate.setDate(reminderDate.getDate() + i);
                    const dateFormated = reminderDate.toISOString().substr(0,10);
                    req.body.reminder_date = dateFormated;
                    req.body.due_date = dateFormated;
                    await Task.create(req.body).then(async (data) => {
                      if(i == 0){
                        parentId = data?.id;
                      }
                      data.parent_id = parentId;
                      await Task.update({'parent_id':parentId}, {where: {id: data.id}});
                      resultData.push(data);
                      await this.insertTaskReminderCustomers(req, data);
                    });
                  }
                }
                //Weekly
                if(req.body.reminder == 3) {
                  req.body.occurrence = req.body.occurrence ? req.body.occurrence : 1;
                  let parentId = '';
                  for(let i = 0;i < req.body.occurrence; i++) {
                    const reminderDate = new Date(reminderSelectedDate);
                    reminderDate.setDate(reminderDate.getDate() + (i*7));
                    const dateFormated = reminderDate.toISOString().substr(0,10);
                    req.body.reminder_date = dateFormated;
                    req.body.due_date = dateFormated;
                    await Task.create(req.body).then(async (data) => {
                      if(i == 0){
                        parentId = data?.id;
                      }
                      data.parent_id = parentId;
                      await Task.update({'parent_id': parentId}, {where: {id: data.id}});
                      resultData.push(data);
                      await this.insertTaskReminderCustomers(req, data);
                    });
                  }
                }
                //Monthly
                if(req.body.reminder == 4) {
                  req.body.occurrence = req.body.occurrence ? req.body.occurrence : 1;
                  let parentId = '';
                  for(let i = 0;i < req.body.occurrence; i++) {
                    const reminderDate = new Date(reminderSelectedDate);                  
                    reminderDate.setMonth(reminderDate.getMonth() + i);            
                    const dateFormated = reminderDate.toISOString().substr(0,10);            
                    req.body.reminder_date = dateFormated;
                    req.body.due_date = dateFormated;
                    await Task.create(req.body).then(async (data) => {
                      if(i == 0){
                        parentId = data?.id;
                      }
                      data.parent_id = parentId;
                      await Task.update({'parent_id':parentId}, {where: {id: data.id}});
                      resultData.push(data);
                      await this.insertTaskReminderCustomers(req, data);
                    });
                  }
                } 
                return resultData
        }
      
        generateTasks().then(async (resultData) => {
          await this.sendSocketRequest(req);
          ResponseModule.respSuccess(req, res, resultData); // Send the created tasks in the response
      }).catch(err => {
          console.error(err);
          ResponseModule.respError(req, res, "Failed to create tasks", err);
      });
      } else {
        super.create(req, res).then(async (data) => {
          if (req.body.tasks_users != undefined) {
            let tasks_users = req.body.tasks_users;
            tasks_users.forEach(element => {
              element.taskId = data.id;
              element.created_by = req.payload.id;
              delete element.id
            });
            await TaskUser.bulkCreate(tasks_users, { returning: true });
          }
          if (req.body.tasks_customers != undefined) {
            let tasks_customers = req.body.tasks_customers;
            tasks_customers.forEach(element => {
              element.taskId = data.id;
              element.created_by = req.payload.id;
              delete element.id
              // this.merchantCustomerController.generalAutomationFun('When new contact is created', req, 0, '', element.merchantCustomerId);
            });
            // console.log(tasks_customers)
            await TaskCustomer.bulkCreate(tasks_customers, { returning: true });
          }
          if (req.body.sub_tasks != undefined) {
            let sub_tasks = req.body.sub_tasks;
            sub_tasks.forEach(element => {
              element.taskId = data.id
              element.created_by = req.payload.id;
              delete element.id
            });
            await SubTask.bulkCreate(sub_tasks, { returning: true });
          }
          await this.sendSocketRequest(req);
          delete req.requestType;
          this.returnData(req, res, resolve, reject, null, data);
        });
      }
    });
  }

  async insertTaskReminderCustomers(req, data) {
    if (req.body.tasks_users != undefined) {
      let tasks_users = req.body.tasks_users;
      tasks_users.forEach(element => {
        element.taskId = data.id;
        element.created_by = req.payload.id;
        delete element.id
      });
      await TaskUser.bulkCreate(tasks_users, { returning: true });
    }
    if (req.body.tasks_customers != undefined) {
      let tasks_customers = req.body.tasks_customers;
      tasks_customers.forEach(element => {
        element.taskId = data.id;
        element.created_by = req.payload.id;
        delete element.id
        // this.merchantCustomerController.generalAutomationFun('When new contact is created', req, 0, '', element.merchantCustomerId);
      });
      // console.log(tasks_customers)
      await TaskCustomer.bulkCreate(tasks_customers, { returning: true });
    }
    if (req.body.sub_tasks != undefined) {
      let sub_tasks = req.body.sub_tasks;
      sub_tasks.forEach(element => {
        element.taskId = data.id
        element.created_by = req.payload.id;
        delete element.id
      });
      await SubTask.bulkCreate(sub_tasks, { returning: true });
    }
  }

  /**
   * Task Update
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  update(req, res) {
    return new Promise(async (resolve, reject) => {
   
      req.requestType = 'return';
      req.body.tasksStatusId = req.body.task_status;    
      req.body.taskTypeId = req.body.type;
      super.update(req, res)
        .then(async (data) => {
          let id = req.body.id;
          if(!req.body.reopen_task) {
            await TaskUser.destroy({ where: { task_id: id } });
            await SubTask.destroy({ where: { task_id: id } });
            await TaskCustomer.destroy({ where: { task_id: id } });
          }
          if (req.body.tasks_users != undefined) {
            let tasks_users = req.body.tasks_users;
            tasks_users.forEach(element => {
              element.taskId = id;
              element.created_by = req.payload.id;
              delete element.id
            });
            await TaskUser.bulkCreate(tasks_users, { returning: true });
          }
          if (req.body.tasks_customers != undefined) {
            let tasks_customers = req.body.tasks_customers;
            tasks_customers.forEach(element => {
              element.taskId = data.id;
              element.created_by = req.payload.id;
              delete element.id
              // this.merchantCustomerController.generalAutomationFun('When new contact is created', req, 0, '', element.merchantCustomerId);
            });            
            await TaskCustomer.bulkCreate(tasks_customers, { returning: true });
          }
          if (req.body.sub_tasks != undefined) {
            let sub_tasks = req.body.sub_tasks;
            sub_tasks.forEach(element => {
              element.taskId = id
              element.created_by = req.payload.id;
              delete element.id
            });
            await SubTask.bulkCreate(sub_tasks, { returning: true });
          }
          await this.sendSocketRequest(req);
          delete req.requestType;
          this.returnData(req, res, resolve, reject, null, data);
        }).catch((err) => {
          console.log(err);
          this.returnData(req, res, resolve, reject, err, []);
        });
    });
  }

  statusUpdate(req, res) {
    return new Promise(async (resolve, reject) => {
      // if(req.body.mark_as_completed == 1) {
      //   const arrTaskStatus = await TaskStatus.findOne({where: {merchantId: req.merchantId, status: [0, 1], defaultCompleted: 1}, order: [['order', 'asc']]})
      //   req.body.task_status = arrTaskStatus.id;
      // }
      console.log(req.body.create)      
      if(req.body.create) {
        const findNotification = await Notification.findOne({where: {description: {[Op.Op.like]: '%'+req.body.create.id + '-' + req.headers.clientdate + '-' + req.payload.id +'%'}}});
        if(findNotification) {
          await Notification.update({"is_read": 1},{where: {description: {[Op.Op.like]: '%'+req.body.create.id + '-' + req.headers.clientdate + '-' + req.payload.id +'%'}}});
        } else {
          const notificationDescription = req.body.create.name + ' is Snooze';
          await Notification.create({
            "module": 'reminder',
            "description": 'Reminder - ' + notificationDescription,
            "moduleId": req.body.id,
            "fromMerchantId" : req.headers.merchantid,
            "toMerchantId" : req.headers.merchantid,
            "is_read": 0,
            "read_by": req.payload.id,
            "notification_date": req.body.create.calender_show_date
          });
        }
        ResponseModule.respSuccess(req, res, {});
      } else if(req.body.mark_as_completed_user) {
        await Notification.update({"is_read": 1},{where: {description: {[Op.Op.like]: '%'+req.body.update.id + '-' + req.body.update.calender_show_date + '-' + req.payload.id +'%'}}});
        req.requestType = 'return';
        req.body.read_by = req.payload.id;
        super.update(req, res)
          .then(async (data) => {
            delete req.requestType;
            this.returnData(req, res, resolve, reject, null, data);
          }).catch((err) => {
            this.returnData(req, res, resolve, reject, err, []);
          });      
      } else {
        req.requestType = 'return';
        super.update(req, res)
          .then(async (data) => {
            delete req.requestType;
            await this.sendSocketRequest(req);
            this.returnData(req, res, resolve, reject, null, data);
          }).catch((err) => {
            console.log(err);
            this.returnData(req, res, resolve, reject, err, []);
          });
        }
    });
  }

  /**
   * Task Data
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  view(req, res) {
    return new Promise(async (resolve, reject) => {
      Task.hasMany(SubTask);
      // TaskUser.belongsTo(MerchantUser);
      req.body.include = [
        { model: SubTask, attributes: ['id', 'name', 'description'] },
        { model: TaskStatus },
        // { model: MerchantUser, attributes: ['id', 'email', 'fname', 'lname', 'profile_pic'], through: { TaskUser }, }
      ];
      req.body.nest = true;
      req.body.raw = false;
      req.requestType = 'return';     
      req.body.where = {
        id: req.params ? req.params.id : '',
        status: { [Op.Op.in]: [0, 1, 2] },
      }
      // req.body.where = {'status': [0,1,2]};
      super.view(req, res).then(async (results) => {     
        const data = results.toJSON();   
        if(data.tasks_status && data.tasks_status.status == 2) {
          data.tasks_status = {};
        }
        const taskUsers = await TaskUser.findAll({where: {taskId: data.id}});
        let artTaskUsers = [];
        for(let i = 0; i < taskUsers.length; i++) {
          const merchantUserData = await MerchantUser.findOne({where: {id: taskUsers[i].merchantUserId.toString()}});
          artTaskUsers.push(merchantUserData);
        }
        data.merchant_users = artTaskUsers;
        data.reminder_time =  data.reminder_time ? moment(new Date()).format('YYYY-MM-DD') + " " +data.reminder_time : '';


        const taskCustomers = await TaskCustomer.findAll({where: {taskId: data.id}});
        let artTaskCustomers = [];
        for(let i = 0; i < taskCustomers.length; i++) {
          const merchantCustomerData = await MerchantCustomer.findOne({where: {id: taskCustomers[i].merchantCustomerId.toString()}});
          artTaskCustomers.push(merchantCustomerData);
        }
        data.merchant_customers = artTaskCustomers;
        if(results.read_by) {
          if(results.read_by.indexOf(req.payload.id) <= -1) {
            await Task.update({'read_by': results.read_by + ',' + req.payload.id}, {where: {id: results.id, task_or_reminder: 0}});
          }
        } else {
          await Task.update({'read_by': req.payload.id}, {where: {id: results.id, task_or_reminder: 0}});
        }
        this.sendSocketRequest(req);
        delete req.requestType;
        this.returnData(req, res, resolve, reject, null, data);
      }).catch((err) => {
        delete req.requestType;
        this.returnData(req, res, resolve, reject, err, []);
      });
    });
  }



  /**
  * Add Task Status
  * @param {object} req
  * @param {object} res
  * @return {object} Promise
  */

  addTaskStatus(req, res) {
    return new Promise(async (resolve, reject) => {
   
      req.body.merchantId = req.headers.merchantid;
      TaskStatus.create(req.body).then(async (data) => {
        this.returnData(req, res, resolve, reject, null, data);
      }).catch((err) => {
        console.log(err);
        this.returnData(req, res, resolve, reject, err, []);
      });
    });
  }


  /**
  * Update Task Status
  * @param {object} req
  * @param {object} res
  * @return {object} Promise
  */

  updateTaskStatus(req, res) {
    return new Promise(async (resolve, reject) => {
        // req.requestType = 'return';      
        Task.update(req.body, { where: { id: req.body.id, merchantId: req.merchantId } }).then(async (data) => {
          ResponseModule.respSuccess(req, res, data);
        }).catch((err) => {
          // console.log(err);
          ResponseModule.respError(req, res, err.message);
        });            
    });
  }


  /**
     * Task List
     * @param  {object} req
     * @param  {object} res
     * @return  {object} Promise
     */
  getTaskStatus(req, res) {
    return new Promise(async (resolve, reject) => {
   
      let whereObj = {};
      // This condition special for dropdown data.
      TaskStatus.findAll({
        where: {
          status: { [Op.Op.in]: [0, 1] },
          merchantId: req.headers.merchantid
        },
        order: [['order', 'asc']],
        raw: true,
        nest:true
      }).then(async (data) => {
        const newData = [];
        newData.push({
          'id': 0,
          'name': 'Not assigned',
          'color': 'black'
        });
        const promises = data.map(async (result) => {
          newData.push(result);
        })
        // newData.push({
        //   'id': -1,
        //   'name': 'Completed',
        //   'color': '#71FF33'
        // })
        await Promise.all(promises);
        ResponseModule.respSuccess(req, res, newData);
        // this.returnData(req, res, resolve, reject, null, data);
      }).catch((err) => {
        // console.log(err);
        ResponseModule.respError(req, res, err.message);
        // this.returnData(req, res, resolve, reject, err, []);
      });        
    });
  }

  deleteTaskStatus(req, res) {
    return new Promise((resolve, reject) => {
   
      const query = {
        where: {
          id: req.params.id || req.body.id,
          merchantId: req.headers.merchantid
        }
      }
      TaskStatus.update(req.body, query)
        .then((data) => {
          if (data) {
            // this.returnData(req, res, resolve, reject, null, req.body);
            ResponseModule.respSuccess(req, res, req.body);
          } else {
            // this.returnData(req, res, resolve, reject, null, data);
            ResponseModule.respSuccess(req, res, data);
          }
        }).catch((err) => {
          console.log(err);
          this.returnData(req, res, resolve, reject, err, []);
        });
    });
  }

  editTaskStatus(req, res) {
    return new Promise(async (resolve, reject) => {
         
      TaskStatus.update(req.body, { where: { id: req.body.id, merchantId: req.headers.merchantid} }).then((data) => {
        ResponseModule.respSuccess(req, res, data);
      }).catch((err) => {
        console.log(err);
        ResponseModule.respError(req, res, err.message);
      });
    });

  }

  editTaskStatusOrder(req, res) {
    return new Promise(async (resolve, reject) => {
   
      req.requestType = 'return';
      let data;
      try{
        const bodyArray = Object.keys(req.body).map(key => req.body[key]);
        req.body=[...bodyArray]
        for (const [index, value] of req.body.entries()) {
          if(value){
          data = await TaskStatus.update({order : index}, { where: { id: value.id} })
          }
          if(index == (req.body.length -1)){
            ResponseModule.respSuccess(req, res, data);
          }
        }
      } catch(err){
        ResponseModule.respError(req, res, err.message);
      }    
    });
  }
}