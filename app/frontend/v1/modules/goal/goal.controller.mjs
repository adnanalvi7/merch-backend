'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import { MerchantUser } from '../merchantUser/merchantUser.model.mjs';
import { MerchantTeam } from '../team/team.model.mjs';
import { Goal } from './goal.model.mjs';
import { GoalTeam } from './goal_team.model.mjs';
import { GoalUser } from './goal_user.model.mjs';
import { GoalMeasure } from '../goalMeasure/goalmeasure.model.mjs';
import Op from 'sequelize';
import Sequelize from 'sequelize';
import moment from 'moment';
import { MerchantTeamUsers } from '../merchantUser/merchantTeamUsers.model.mjs';
import * as ResponseModule from '../../common/services/response.mjs';
import { MerchantCustomerLeads } from '../merchantCustomerLead/merchantCustomerLead.model.mjs';
import { MerchantLeadDeals } from '../merchantCustomerLead/merchantLeadDeal.mjs';
import { quotesTemplate } from '../quote listing/quotesTemplatesListings.model.mjs';
import { dealActionDetails } from '../merchantCustomerLead/merchantDealActionDetails.model.mjs';
import { quotesRecurring } from '../quote listing/quotesRecurringInvoices.model.mjs';

/**
 * A class that can return the number 10
 */
export default class GoalController extends Common {
  constructor() {
    super(Goal);
    this.index = this.index.bind(this);
    this.dealGoal = this.dealGoal.bind(this);
    this.create = this.create.bind(this);
    this.update = this.update.bind(this);
    this.view = this.view.bind(this);
    this.delete = this.delete.bind(this);
    this.viewPath = '../app/frontend/v1/view/pages/goal';
  }

  /**
   * Goal List
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */

  index(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      const userId = this.request.payload.id;

      const userTeamListId = [];
      const userTeamList = await MerchantTeamUsers.findAll({
        where: { userId: userId }, attributes: ['merchantTeamId']
      },
      );
      const promises = userTeamList.map(async (result) => {
        userTeamListId.push(result.merchantTeamId)
      })
      await Promise.all(promises);

      Goal.hasMany(GoalTeam);
      Goal.hasMany(GoalUser);
      MerchantTeam.hasMany(MerchantTeamUsers);
      this.request.body.include = [
        { model: MerchantTeam, attributes: ['id', 'name'], through: { attributes: [] } },
        { model: MerchantUser, attributes: ['id', 'email', 'fname', 'lname', 'profile_pic'], through: { attributes: [] } },
        { model: GoalUser },
        { model: GoalTeam },
      ];

      this.request.body.nest = true;
      this.request.body.rawNest = true;
      this.request.requestType = 'return';
      this.request.body.sortField = 'order';
      this.request.body.sortOrder = 'asc';

      this.request.body.where = {
        merchantId: this.request.merchantId,
        [Op.Op.or]: [
          Sequelize.where(Sequelize.col('goals_users.user_id'), {
            [Op.Op.eq]: userId
          }),
          Sequelize.where(Sequelize.col('goals_teams.team_id'), {
            [Op.Op.in]: userTeamListId
          }),
        ]
      };

      super.index(this.request, this.response).then(async (results) => {
        const promises = results.map(async (result) => {
          const temp = result.toJSON();
          temp.left_time = moment(result.ending_date).fromNow();
          const goalsMeasureName = await GoalMeasure.findOne({where: {id: result.goalsMeasureId}});


          if (result.type == "user" && result.merchant_users.length > 0) {
            try {
              await Promise.all(result.merchant_users.map(async (el) => el.id)).then(async (userIdData) => {

                if(goalsMeasureName.measure_title && goalsMeasureName.measure_title != null) {
                  if(goalsMeasureName.measure_title == 'Quotes') {

                    let quotesTemplateData = await quotesTemplate.findAll({
                      where: {
                          [Op.Op.and]: [
                              { merchant_id: result.merchantId },
                              {
                                  [Op.Op.or]: [
                                      { deleted_at: null }, 
                                      { deleted_at: { [Op.Op.ne]: null } }
                                  ]
                              },
                          ],
                          created_at : {
                            [Op.Op.between]: [result.starting_date + " 00:00:00", result.ending_date + " 23:59:59"]
                          }
                      },
                      paranoid: false 
                  });

                  if(result.goal_num_val == 'value') {
                    let payment = 0;
                    for(let a = 0; a < quotesTemplateData.length ; a++) {
                      if(quotesTemplateData[a].payment != null) {
                      let quotesTemplateDatapayment= (quotesTemplateData[a].payment).trim()
                        if(quotesTemplateDatapayment != '') {
                          payment += parseInt(quotesTemplateDatapayment.replace(/\,/g,''))
                        }
                      }
                    }
                    temp.leadCount = payment;
                  } else {
                    temp.leadCount = quotesTemplateData.length;
                   }

                  temp.leadPercentage = (temp.leadCount / result.goal_value * 100).toFixed(2)

                  } else if(goalsMeasureName.measure_title == 'Deals Won') {
                    dealActionDetails.belongsTo(MerchantLeadDeals);
                    MerchantLeadDeals.hasMany(dealActionDetails);
                    const dealActionDetailsData = await dealActionDetails.findAll({
                        where: {
                          status : 'won'},
                          include: [{
                            model: MerchantLeadDeals,
                            where: {
                              merchant_user_id:userIdData,
                              created_at: {
                                  [Op.Op.between]: [result.starting_date + " 00:00:00", result.ending_date + " 23:59:59"]
                                }
                            }
                        }],
                      });
                      if(dealActionDetailsData && dealActionDetailsData.length > 0){
                        let dealValue = 0;
                        let dealCount = [];
                        for(let a = 0; a < dealActionDetailsData.length ; a++) {
                          if(dealActionDetailsData[a].merchant_lead_deal != null) {
                            const merchantLeadDeal = dealActionDetailsData[a].merchant_lead_deal;
                            dealCount.push(merchantLeadDeal);
                            dealValue += Number(merchantLeadDeal.value.replace(/\ /g,''));
                          }
                        }
                        if(result.goal_num_val == 'value') {
                          temp.leadCount = dealValue;
                        } else {
                          temp.leadCount = dealCount.length;
                         }
                        temp.leadPercentage = (temp.leadCount / result.goal_value * 100).toFixed(2)
                      }
                  } else if(goalsMeasureName.measure_title == 'Invoices') {
                    let quotesTemplateData = await quotesTemplate.findAll({
                      where: {
                          [Op.Op.and]: [
                              { merchant_id: result.merchantId ,  recurring_invoice_id: { [Op.Op.ne]: '' } },
                              {
                                  [Op.Op.or]: [
                                      { deleted_at: null }, 
                                      { deleted_at: { [Op.Op.ne]: null } }
                                  ]
                              },
                          ],
                          created_at : {
                            [Op.Op.between]: [result.starting_date + " 00:00:00", result.ending_date + " 23:59:59"]
                          }
                      },
                      paranoid: false 
                  });

                  if(result.goal_num_val == 'value') {
                    let payment = 0;
                    for(let a = 0; a < quotesTemplateData.length ; a++) {
                      if(quotesTemplateData[a].payment != null) {
                      let quotesTemplateDatapayment= (quotesTemplateData[a].payment).trim()
                        if(quotesTemplateDatapayment != '') {
                          payment += parseInt(quotesTemplateDatapayment.replace(/\,/g,''))
                        }
                      }
                    }
                    temp.leadCount = payment;
                  } else {
                    temp.leadCount = quotesTemplateData.length;
                   }

                  temp.leadPercentage = (temp.leadCount / result.goal_value * 100).toFixed(2)
      
                  } else if(goalsMeasureName.measure_title == 'Sales Orders') {
                    let quotesTemplateData = await quotesTemplate.findAll({
                      where: {
                          [Op.Op.and]: [
                              { merchant_id: result.merchantId ,  sales_order_status: 1 },
                              {
                                  [Op.Op.or]: [
                                      { deleted_at: null }, 
                                      { deleted_at: { [Op.Op.ne]: null } }
                                  ]
                              },
                          ],
                          created_at : {
                            [Op.Op.between]: [result.starting_date + " 00:00:00", result.ending_date + " 23:59:59"]
                          }
                      },
                      paranoid: false 
                  });

                  if(result.goal_num_val == 'value') {
                    let payment = 0;
                    for(let a = 0; a < quotesTemplateData.length ; a++) {
                      if(quotesTemplateData[a].payment != null) {
                      let quotesTemplateDatapayment= (quotesTemplateData[a].payment).trim()
                        if(quotesTemplateDatapayment != '') {
                          payment += parseInt(quotesTemplateDatapayment.replace(/\,/g,''))
                        }
                      }
                    }
                    temp.leadCount = payment;
                  } else {
                    temp.leadCount = quotesTemplateData.length;
                   }

                  temp.leadPercentage = (temp.leadCount / result.goal_value * 100).toFixed(2)
      
                  }  else if(goalsMeasureName.measure_title == 'Leads'){
                    let merchantCustomerLeads = await MerchantCustomerLeads.findAll({ raw: true, where: 
                      { 
                        merchantId: req.headers.merchantid, 
                        merchantUserId: userIdData,
                        created_at: {
                          [Op.Op.between]: [result.starting_date + " 00:00:00", result.ending_date + " 23:59:59"]
                        }
                      }
                    });
                    if(merchantCustomerLeads && merchantCustomerLeads.length > 0) {
                      temp.leadCount = merchantCustomerLeads.length;
                      temp.leadPercentage = (temp.leadCount / result.goal_value * 100).toFixed(2)
                    }
          
                  }
                }
              })
            } catch (err) {
              console.log("error in user type goal", err);
            }
          } else if (result.type == "team" && result.goals_teams.length > 0) {
            try {
              await Promise.all(result.merchant_teams.map(async (el) => el.id)).then(async (data) => {
                await MerchantTeamUsers.findAll({
                  where: { merchantTeamId: data },
                  attributes: ["merchantUserId"],
                  raw: true
                }).then(async (rec) => {
                  await Promise.all(rec.map(async (el) => el.merchantUserId)).then(async (userIds) => {
                    // temp.leadCount = (await MerchantCustomerLeads.count({
                    //   where: {
                    //     merchantUserId: userIds,
                    //     created_at: {
                    //       [Op.Op.between]: [result.starting_date + " 00:00:00", result.ending_date + " 23:59:59"]
                    //     }
                    //   }
                    // }))

                    // temp.leadPercentage = (temp.leadCount / result.goal_value * 100).toFixed(2)
                    if(goalsMeasureName.measure_title && goalsMeasureName.measure_title != null) {
                      if(goalsMeasureName.measure_title == 'Quotes') {
    
                        let quotesTemplateData = await quotesTemplate.findAll({
                          where: {
                              [Op.Op.and]: [
                                  { merchant_id: result.merchantId },
                                  {
                                      [Op.Op.or]: [
                                          { deleted_at: null }, 
                                          { deleted_at: { [Op.Op.ne]: null } }
                                      ]
                                  },
                              ],
                              created_at : {
                                [Op.Op.between]: [result.starting_date + " 00:00:00", result.ending_date + " 23:59:59"]
                              }
                          },
                          paranoid: false 
                      });
    
                      if(result.goal_num_val == 'value') {
                        let payment = 0;
                        for(let a = 0; a < quotesTemplateData.length ; a++) {
                          if(quotesTemplateData[a].payment != null) {
                          let quotesTemplateDatapayment= (quotesTemplateData[a].payment).trim()
                            if(quotesTemplateDatapayment != '') {
                              payment += parseInt(quotesTemplateDatapayment.replace(/\,/g,''))
                            }
                          }
                        }
                        temp.leadCount = payment;
                      } else {
                        temp.leadCount = quotesTemplateData.length;
                       }
    
                      temp.leadPercentage = (temp.leadCount / result.goal_value * 100).toFixed(2)
    
                      } else if(goalsMeasureName.measure_title == 'Deals Won') {
                        dealActionDetails.belongsTo(MerchantLeadDeals);
                        MerchantLeadDeals.hasMany(dealActionDetails);
                        const dealActionDetailsData = await dealActionDetails.findAll({
                            where: {
                              status : 'won'},
                              include: [{
                              model: MerchantLeadDeals,
                              merchant_user_id:userIds,
                              created_at: {
                                  [Op.Op.between]: [result.starting_date + " 00:00:00", result.ending_date + " 23:59:59"]
                                }
                          }],
                          });
                          if(dealActionDetailsData && dealActionDetailsData.length > 0){
                            let dealValue = 0;
                            let dealCount = [];
                            for(let a = 0; a < dealActionDetailsData.length ; a++) {
                              if(dealActionDetailsData[a].merchant_lead_deal != null) {
                                const merchantLeadDeal = dealActionDetailsData[a].merchant_lead_deal;
                                dealCount.push(merchantLeadDeal);
                                dealValue += Number(merchantLeadDeal.value);
                              }
                            }
                            if(result.goal_num_val == 'value') {
                              temp.leadCount = dealValue;
                            } else {
                              temp.leadCount = dealCount.length;
                             }
                            temp.leadPercentage = (temp.leadCount / result.goal_value * 100).toFixed(2)
                          }
                      } else if(goalsMeasureName.measure_title == 'Invoices') {
                        let quotesTemplateData = await quotesTemplate.findAll({
                          where: {
                              [Op.Op.and]: [
                                  { merchant_id: result.merchantId ,  recurring_invoice_id: { [Op.Op.ne]: '' } },
                                  {
                                      [Op.Op.or]: [
                                          { deleted_at: null }, 
                                          { deleted_at: { [Op.Op.ne]: null } }
                                      ]
                                  },
                              ],
                              created_at : {
                                [Op.Op.between]: [result.starting_date + " 00:00:00", result.ending_date + " 23:59:59"]
                              }
                          },
                          paranoid: false 
                      });
    
                      if(result.goal_num_val == 'value') {
                        let payment = 0;
                        for(let a = 0; a < quotesTemplateData.length ; a++) {
                          if(quotesTemplateData[a].payment != null) {
                          let quotesTemplateDatapayment= (quotesTemplateData[a].payment).trim()
                            if(quotesTemplateDatapayment != '') {
                              payment += parseInt(quotesTemplateDatapayment.replace(/\,/g,''))
                            }
                          }
                        }
                        temp.leadCount = payment;
                      } else {
                        temp.leadCount = quotesTemplateData.length;
                       }
    
                      temp.leadPercentage = (temp.leadCount / result.goal_value * 100).toFixed(2)
          
                      } else if(goalsMeasureName.measure_title == 'Sales Orders') {
                        let quotesTemplateData = await quotesTemplate.findAll({
                          where: {
                              [Op.Op.and]: [
                                  { merchant_id: result.merchantId ,  sales_order_status: 1 },
                                  {
                                      [Op.Op.or]: [
                                          { deleted_at: null }, 
                                          { deleted_at: { [Op.Op.ne]: null } }
                                      ]
                                  },
                              ],
                              created_at : {
                                [Op.Op.between]: [result.starting_date + " 00:00:00", result.ending_date + " 23:59:59"]
                              }
                          },
                          paranoid: false 
                      });
    
                      if(result.goal_num_val == 'value') {
                        let payment = 0;
                        for(let a = 0; a < quotesTemplateData.length ; a++) {
                          if(quotesTemplateData[a].payment != null) {
                          let quotesTemplateDatapayment= (quotesTemplateData[a].payment).trim()
                            if(quotesTemplateDatapayment != '') {
                              payment += parseInt(quotesTemplateDatapayment.replace(/\,/g,''))
                            }
                          }
                        }
                        temp.leadCount = payment;
                      } else {
                        temp.leadCount = quotesTemplateData.length;
                       }
    
                      temp.leadPercentage = (temp.leadCount / result.goal_value * 100).toFixed(2)
          
                      } else if(goalsMeasureName.measure_title == 'Leads'){
                        let merchantCustomerLeads = await MerchantCustomerLeads.findAll({ raw: true, where: 
                          { 
                            merchantId: req.headers.merchantid, 
                            merchantUserId: userIds,
                            created_at: {
                              [Op.Op.between]: [result.starting_date + " 00:00:00", result.ending_date + " 23:59:59"]
                            }
                          }
                        });
                        if(merchantCustomerLeads && merchantCustomerLeads.length > 0) {
                          temp.leadCount = merchantCustomerLeads.length;
                          temp.leadPercentage = (temp.leadCount / result.goal_value * 100).toFixed(2)
                        }
              
                      }
                    }
                  })
                })
              })

            } catch (err) {
              console.log("error in team type goal", err);
            }
          }
          return temp;
        })
        const resultData = await Promise.all(promises);
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, null, resultData);
      }).catch((err) => {
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, err, []);
      });
    });
  }


  /**
 * Deal Goal List
 * @param  {object} req
 * @param  {object} res
 * @return  {object} Promise
 */

  dealGoal(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      const userId = this.request.headers['x-user-id'];
      const dealGoalsMeasures =  await GoalMeasure.findOne({where: {'measure_title': 'Deals Won'}});
      const userTeamListId = [];
      const userTeamList = await MerchantTeamUsers.findAll({
        where: { userId: userId }, attributes: ['merchantTeamId']
      },
      );
      const promises = userTeamList.map(async (result) => {
        userTeamListId.push(result.merchantTeamId)
      })
      await Promise.all(promises);

      Goal.hasMany(GoalTeam);
      Goal.hasMany(GoalUser);
      MerchantTeam.hasMany(MerchantTeamUsers);
      this.request.body.include = [
        { model: MerchantTeam, attributes: ['id', 'name'], through: { attributes: [] } },
        { model: MerchantUser, attributes: ['id', 'email', 'fname', 'lname', 'profile_pic'], through: { attributes: [] } },
        { model: GoalUser },
        { model: GoalTeam },
      ];

      this.request.body.nest = true;
      this.request.body.rawNest = true;
      this.request.requestType = 'return';
      this.request.body.sortField = 'order';
      this.request.body.sortOrder = 'asc';

      this.request.body.where = {
        merchantId: this.request.headers['merchantid'],
        goal_measure: dealGoalsMeasures.id,
        goal_num_val: 'value',
        [Op.Op.or]: [
          Sequelize.where(Sequelize.col('goals_users.user_id'), {
            [Op.Op.eq]: userId
          }),
          Sequelize.where(Sequelize.col('goals_teams.team_id'), {
            [Op.Op.in]: userTeamListId
          }),
        ]
      };

      super.index(this.request, this.response).then(async (results) => {
        const promises = results.map(async (result) => {
          const temp = result.toJSON();
          temp.left_time = moment(result.ending_date).fromNow();
          const goalsMeasureName = await GoalMeasure.findOne({where: {id: result.goalsMeasureId}});


          if (result.type == "user" && result.merchant_users.length > 0) {
            try {
              await Promise.all(result.merchant_users.map(async (el) => el.id)).then(async (userIdData) => {

                if(goalsMeasureName.measure_title && goalsMeasureName.measure_title != null) {
                 if(goalsMeasureName.measure_title == 'Deals Won') {
                    dealActionDetails.belongsTo(MerchantLeadDeals);
                    MerchantLeadDeals.hasMany(dealActionDetails);
                    const dealActionDetailsData = await dealActionDetails.findAll({
                        where: {
                          status : 'won'},
                          include: [{
                            model: MerchantLeadDeals,
                            where: {
                              merchant_user_id:userIdData,
                              created_at: {
                                  [Op.Op.between]: [result.starting_date + " 00:00:00", result.ending_date + " 23:59:59"]
                                }
                            }
                        }],
                      });
                      if(dealActionDetailsData && dealActionDetailsData.length > 0){
                        let dealValue = 0;
                        let dealCount = [];
                        for(let a = 0; a < dealActionDetailsData.length ; a++) {
                          if(dealActionDetailsData[a].merchant_lead_deal != null) {
                            const merchantLeadDeal = dealActionDetailsData[a].merchant_lead_deal;
                            dealCount.push(merchantLeadDeal);
                            dealValue += Number(merchantLeadDeal.value.replace(/\ /g,''));
                          }
                        }
                        if(result.goal_num_val == 'value') {
                          temp.leadCount = dealValue;
                        } else {
                          temp.leadCount = dealCount.length;
                          }
                        temp.leadPercentage = (temp.leadCount / result.goal_value * 100).toFixed(2)
                      }
                  }
                }
              })
            } catch (err) {
              console.log("error in user type goal", err);
            }
          } else if (result.type == "team" && result.goals_teams.length > 0) {
            try {
              await Promise.all(result.merchant_teams.map(async (el) => el.id)).then(async (data) => {
                await MerchantTeamUsers.findAll({
                  where: { merchantTeamId: data },
                  attributes: ["merchantUserId"],
                  raw: true
                }).then(async (rec) => {
                  await Promise.all(rec.map(async (el) => el.merchantUserId)).then(async (userIds) => {
                    if(goalsMeasureName.measure_title && goalsMeasureName.measure_title != null) {
                      if(goalsMeasureName.measure_title == 'Deals Won') {
                        dealActionDetails.belongsTo(MerchantLeadDeals);
                        MerchantLeadDeals.hasMany(dealActionDetails);
                        const dealActionDetailsData = await dealActionDetails.findAll({
                            where: {
                              status : 'won'},
                              include: [{
                              model: MerchantLeadDeals,
                              merchant_user_id:userIds,
                              created_at: {
                                  [Op.Op.between]: [result.starting_date + " 00:00:00", result.ending_date + " 23:59:59"]
                                }
                          }],
                          });
                          if(dealActionDetailsData && dealActionDetailsData.length > 0){
                            let dealValue = 0;
                            let dealCount = [];
                            for(let a = 0; a < dealActionDetailsData.length ; a++) {
                              if(dealActionDetailsData[a].merchant_lead_deal != null) {
                                const merchantLeadDeal = dealActionDetailsData[a].merchant_lead_deal;
                                dealCount.push(merchantLeadDeal);
                                dealValue += Number(merchantLeadDeal.value);
                              }
                            }
                            if(result.goal_num_val == 'value') {
                              temp.leadCount = dealValue;
                            } else {
                              temp.leadCount = dealCount.length;
                              }
                            temp.leadPercentage = (temp.leadCount / result.goal_value * 100).toFixed(2)
                          }
                      }
                    }
                  })
                })
              })

            } catch (err) {
              console.log("error in team type goal", err);
            }
          }
          return temp;
        })
        const resultData = await Promise.all(promises);
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, null, resultData);
      }).catch((err) => {
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, err, []);
      });
    });
  }


  /**
   * Goal Insert
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  create(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      // Goal.hasMany(GoalTeam);
      // Goal.hasMany(GoalUser);
      this.request.body.merchantId = this.request.merchantId;
      // this.request.body.include = [GoalTeam, GoalUser];
      this.request.requestType = 'return';
      this.request.body.goal_num_val = this.request.body.goalNumberValue
      super.create(this.request, this.response)
        .then(async (data) => {
          const id = data.id;
          await Goal.update({ 'order': id }, { where: { id: id } });
          if (this.request.body.goals_users != undefined) {
            let users = this.request.body.goals_users;
            users.forEach(async element => {
              element.goalId = id
              await GoalUser.create(element);
            });
          }
          if (this.request.body.goals_teams != undefined) {
            let teams = this.request.body.goals_teams;
            teams.forEach(async element => {
              element.goalId = id
              await GoalTeam.create(element);
            });
          }
          delete this.request.requestType;
          this.returnData(req, res, resolve, reject, null, data);
        }).catch((err) => {
          console.log(err);
          this.returnData(req, res, resolve, reject, err, []);
        });
    });
  }

  /**
   * Goal Update
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  update(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      if (this.request.body.action == 'updateOrder') {
        this.request.body.updateOrder.forEach(async element => {
          await Goal.update({ 'order': element.order }, { where: { id: element.id } });
        });
        ResponseModule.respSuccess(req, res, this.request.body.updateOrder);
      } else {
        this.request.requestType = 'return';
        super.update(this.request, this.response)
          .then(async (data) => {
            let id = this.request.body.id
            await GoalUser.destroy({ where: { goal_id: id } });
            await GoalTeam.destroy({ where: { goal_id: id } });
            if (this.request.body.goals_users != undefined) {
              var users = this.request.body.goals_users;
              users.forEach(async element => {
                element.goalId = id
                delete element.id
                await GoalUser.create(element);
              });
              // await GoalUser.bulkCreate(users, { returning: true });
            }
            if (this.request.body.goals_teams != undefined) {
              var teams = this.request.body.goals_teams;
              teams.forEach(async element => {
                element.goalId = id
                delete element.id
                await GoalTeam.create(element);
              });
              // await GoalTeam.bulkCreate(teams, { returning: true });
            }
            delete this.request.requestType;
            this.returnData(req, res, resolve, reject, null, data);
          }).catch((err) => {
            this.returnData(req, res, resolve, reject, err, []);
          });
      }
    });
  }

  /**
  * Goal Data
  * @param  {object} req
  * @param  {object} res
  * @return  {object} Promise
  */
  view(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.body.include = [
        { model: MerchantTeam, attributes: ['id', 'name'], through: { attributes: [] } },
        { model: MerchantUser, attributes: ['id', 'email', 'fname', 'lname', 'profile_pic'], through: { attributes: [] }, },
        { model: GoalMeasure }
      ];
      this.request.body.nest = true;
      this.request.body.raw = false;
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
  * Datele Goal
  * @param {object} req
  * @param {object} res
  * @return {object} Promise
  */
  delete(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.requestType = 'return';
      super.delete(this.request, this.response)
        .then(async (data) => {
          let id = this.request.params.id
          GoalUser.destroy({ where: { goal_id: id } });
          GoalTeam.destroy({ where: { goal_id: id } });
          delete this.request.requestType;
          this.returnData(req, res, resolve, reject, null, data);
        }).catch((err) => {
          console.log(err);
          this.returnData(req, res, resolve, reject, err, []);
        });
    });
  }
}