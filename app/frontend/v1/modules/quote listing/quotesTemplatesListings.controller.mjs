"use strict";
import Common from "../../common/controllers/common.controller.mjs";
import { MerchantCustomer } from "../merchantCustomer/merchantCustomer.model.mjs";
import { quotesTemplate } from "./quotesTemplatesListings.model.mjs";
import { quotesPaymentListing } from "./quotesPaymentListing.model.mjs";
import { MerchantCustomerMainAddress } from "../merchantCustomer/merchantCustomerMainAddress.model.mjs";
import Sequelize from 'sequelize';
import Op from 'sequelize';

/**
 * A class that can return the number 10
 */
export default class QuotesTemplateController extends Common {
  constructor() {
    super(quotesTemplate);
    // this.viewPath = '../app/backend/v1/view/pages/plan';
    this.index = this.index.bind(this);
    this.ratioQuotesSales= this.ratioQuotesSales.bind(this);
    this.ratioQuotesStage= this.ratioQuotesStage.bind(this);
    this.salesOrderPerRegion= this.salesOrderPerRegion.bind(this);
    this.quoteInvoices= this.quoteInvoices.bind(this);
    this.quoteAccountStatement= this.quoteAccountStatement.bind(this);
    this.ratioQouteOverview= this.ratioQouteOverview.bind(this);
    this.ratioTeamQouteOverview= this.ratioTeamQouteOverview.bind(this);
    this.invoicesOverview= this.invoicesOverview.bind(this);
    this.PaymentListing= this.PaymentListing.bind(this);

  }

  /**
   * quotes Template
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */

  index(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.body.nest = true;
      this.request.body.rawNest = true;
      this.request.requestType = "return";
      let merchantId = this.request.headers.merchantid;
      let { startDate, endDate } = this.request.body;

      MerchantCustomer.hasOne(quotesTemplate, {
      foreignKey: 'contact_id',
      });

      quotesTemplate.belongsTo(MerchantCustomer, {
      foreignKey: 'contact_id',
      });

      let whereCondition = {
        merchant_id: merchantId,
        sales_order_status: 1,
      };

      if (startDate && endDate) {
        whereCondition.created_at = {
          [Op.Op.between]: [startDate + " 00:00:00", endDate + " 23:59:59"]
        };
      }
      quotesTemplate
        .findAll({
          attributes: [
            ["contact_id", "contactId"],
            ["client_name", "name"],
            ["agent", "salesRep"],
            ["organization", "agency"],
            [
              Sequelize.fn(
                "SUM",
                Sequelize.cast(
                  Sequelize.fn(
                    "REPLACE",
                    Sequelize.fn("TRIM", Sequelize.col("payment")),
                    ",",
                    ""
                  ),
                  "DECIMAL(10,2)"
                )
              ),
              "value",
            ],
            [Sequelize.fn("COUNT", Sequelize.col("contact_id")), "sOrders"],
          ],
          include: [
            {
              model: MerchantCustomer,
              attributes: ['profile_photo'],
            }
          ],
          where: whereCondition,
          group: ["contact_id"],
          order: [[Sequelize.literal("value"), "DESC"]],
        })
        .then(async (data) => {
          delete req.requestType;
         
          this.returnData(req, res, resolve, reject, null, data);
        })
        .catch((err) => {
          delete this.request.requestType;
          this.returnData(req, res, resolve, reject, err, []);
        });
    });
    
    
  }

  
  ratioQuotesSales(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.body.nest = true;
      this.request.body.rawNest = true;
      this.request.requestType = "return";
      let merchantId = this.request.headers.merchantid;
      let { startDate, endDate } = this.request.body;
      let whereCondition = {
        merchant_id: merchantId,
      };
    
      if (startDate && endDate) {
        whereCondition.created_at = {
          [Op.Op.between]: [startDate + " 00:00:00", endDate + " 23:59:59"]
        };
      }
    
      quotesTemplate
        .findAll({
          where: whereCondition,
        })
        .then(async (data) => {
          let salesOrder = [];
          let qoutesListing = [];
          // let completeSalesOrder = [];
          let cancleSalesOrder = [];
          let totalSalesValue = 0;
          let totalQuotesValue = 0;
          let totalSalesNumber = 0;
          let completeSalesNumber = 0;
          let totalCancelSalesNumber = 0;
          let totalQuotesNumber = 0;
    
          data.forEach((quote) => {
            // Trim payment value (if exists)
            if (quote.payment) {
              quote.payment = quote.payment.toString().trim();
            }
    
            if (quote.sales_order_status === 1) {
              salesOrder.push(quote);
              totalSalesValue += parseFloat(quote.payment || 0);
              if(quote.sales_order_cancel === 1){
                cancleSalesOrder.push(quote);
              }
            }
            qoutesListing.push(quote);
            totalQuotesValue += parseFloat(quote.payment || 0);
          });

          totalSalesNumber = salesOrder.length;
          totalQuotesNumber = qoutesListing.length;
          totalCancelSalesNumber = cancleSalesOrder.length;
          completeSalesNumber = totalSalesNumber - totalCancelSalesNumber
          let responseData = {
            totalSalesValue,
            totalQuotesValue,
            totalSalesNumber,
            totalQuotesNumber,
            totalCancelSalesNumber,
            completeSalesNumber
          };
          delete req.requestType;
          this.returnData(req, res, resolve, reject, null, responseData);
        })
        .catch((err) => {
          delete this.request.requestType;
          this.returnData(req, res, resolve, reject, err, { 
            totalSalesValue: 0, 
            totalQuotesValue: 0,
            totalSalesNumber: 0, 
            totalQuotesNumber: 0 
          });
        });
    });
  }

  salesOrderPerRegion(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.body.nest = true;
      this.request.body.rawNest = true;
      this.request.requestType = "return";
      let merchantId = this.request.headers.merchantid;
      let { startDate, endDate } = this.request.body;
      let whereCondition = {
        merchant_id: merchantId,
        sales_order_status : 1
      };
    
      if (startDate && endDate) {
        whereCondition.created_at = {
          [Op.Op.between]: [startDate + " 00:00:00", endDate + " 23:59:59"]
        };
      }

      quotesTemplate.hasMany(MerchantCustomerMainAddress, {
        foreignKey: 'customer_id',
        sourceKey: 'contact_id'
        });

      quotesTemplate
        .findAll({
          where: whereCondition,
          include: [
            {
              model: MerchantCustomerMainAddress,
              attributes: ['countryId','state','city'],
            }
          ],
          attributes: ['contact_id','id','client_name','sales_order_status','payment'],
        })
        .then(async (data) => {

          data.forEach((quote) => {
            if (quote.payment) {
              quote.payment = quote.payment.toString().trim();
            }
          });
          delete req.requestType;
          this.returnData(req, res, resolve, reject, null, data);
        })
        .catch((err) => {
          delete this.request.requestType;
          this.returnData(req, res, resolve, reject, err, []);
        });
    });
  }

  async ratioQuotesStage(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.body.nest = true;
      this.request.body.rawNest = true;
      this.request.requestType = "return";
      let merchantId = this.request.headers.merchantid;
      let { startDate, endDate } = this.request.body;

      let whereCondition = {
        merchant_id: merchantId,
      };

      if (startDate && endDate) {
        whereCondition.created_at = {
          [Op.Op.between]: [startDate + " 00:00:00", endDate + " 23:59:59"],
        };
      }

      quotesTemplate
        .findAll({
          where: whereCondition,
          attributes: [
            [Sequelize.col("stage_name"), "stageName"],
            [Sequelize.col("stage_color"), "stageColor"],
            [Sequelize.fn("COUNT", Sequelize.col("id")), "noOfQuotes"],
          ],
          group: ["stage_id"],
        })
        .then(async (data) => {
          delete req.requestType;
          this.returnData(req, res, resolve, reject, null, data);
        })
        .catch((err) => {
          delete req.requestType;
          this.returnData(req, res, resolve, reject, err, {});
        });
    });
  }

  async quoteInvoices(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.body.nest = true;
      this.request.body.rawNest = true;
      this.request.requestType = "return";
      let merchantId = this.request.headers.merchantid;
      let { startDate, endDate } = this.request.body;

      let whereCondition = {
        merchant_id: merchantId,
        recurring_invoice_id: {
          [Op.Op.ne]: null,
          [Op.Op.ne]: '',
        },
      };

      if (startDate && endDate) {
        whereCondition.created_at = {
          [Op.Op.between]: [startDate + " 00:00:00", endDate + " 23:59:59"],
        };
      }

      quotesTemplate
        .findAll({
          where: whereCondition,
          attributes: [
          'id','recurring_invoice_id','stage_name','stage_color'
          ],
          // group: ["stage_id"],
        })
        .then(async (data) => {
        
          await Promise.all(data.map(async (quote) => {
            let wherePaymentListingCondition = {
              quote_id: quote?.id,
              recurring_invoice_id: {
                [Op.Op.ne]: null,
                [Op.Op.ne]: '',
              },
            };
          
            const quotesPaymentListingData = await quotesPaymentListing.findOne({ where: wherePaymentListingCondition });
            quote.stage_name = quotesPaymentListingData ? quotesPaymentListingData?.status : 'Pending';
          }));
          
          delete req.requestType;
          this.returnData(req, res, resolve, reject, null, data);
        })
        .catch((err) => {
          delete req.requestType;
          this.returnData(req, res, resolve, reject, err, {});
        });
    });
  }

  async quoteAccountStatement(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.body.nest = true;
      this.request.body.rawNest = true;
      this.request.requestType = "return";
      let merchantId = this.request.headers.merchantid;
      let { startDate, endDate, quotetype } = this.request.body;
      let whereCondition = {}

      if(quotetype == 'Sales Order'){
        whereCondition = {
          merchant_id: merchantId,
          sales_order_status: 1
        };
      } else if(quotetype == 'Invoice'){
        whereCondition = {
          merchant_id: merchantId,
          recurring_invoice_id: {
            [Op.Op.ne]: null,
            [Op.Op.ne]: '',
          },
        };
      }

     

      if (startDate && endDate) {
        whereCondition.created_at = {
          [Op.Op.between]: [startDate + " 00:00:00", endDate + " 23:59:59"],
        };
      }

      quotesTemplate
        .findAll({
          where: whereCondition,
          attributes: [
          'id','recurring_invoice_id','client_name','payment'
          ],
        })
        .then(async (data) => {
          let temp = [];
          await Promise.all(data.map(async (quote) => {
            let wherePaymentListingCondition = {
              quote_id: quote?.id,
              // recurring_invoice_id: {
              //   [Op.Op.ne]: null,
              //   [Op.Op.ne]: '',
              // },
            };
          
            const quotesPaymentListingData = await quotesPaymentListing.findOne({ where: wherePaymentListingCondition });
            if(quotesPaymentListingData){
              temp.push({quotesPaymentListingData:quotesPaymentListingData,quoteData:quote})
            }
          }));
          
          delete req.requestType;
          this.returnData(req, res, resolve, reject, null, temp);
        })
        .catch((err) => {
          delete req.requestType;
          this.returnData(req, res, resolve, reject, err, {});
        });
    });
  }

  async ratioQouteOverview(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.body.nest = true;
      this.request.body.rawNest = true;
      this.request.requestType = "return";
      let merchantId = this.request.headers.merchantid;
      let { startDate, endDate } = this.request.body;
      let whereCondition = {
        merchant_id: merchantId,
      };
    
      if (startDate && endDate) {
        whereCondition.created_at = {
          [Op.Op.between]: [startDate + " 00:00:00", endDate + " 23:59:59"]
        };
      }
    
      quotesTemplate
        .findAll({
          where: whereCondition,
        })
        .then(async (data) => {
          let salesOrder = [];
          let qoutesListing = [];
          let totalSalesNumber = 0;
          let totalQuotesNumber = 0;
          let totalAllQuotesNumber = 0;

    
          data.forEach((quote) => {
            qoutesListing.push(quote);
            
            if (quote.sales_order_status === 1) {
              salesOrder.push(quote);
            }
          });

          totalSalesNumber = salesOrder.length;
          totalQuotesNumber = qoutesListing.length;
          totalAllQuotesNumber = totalSalesNumber + totalQuotesNumber
          	
          let percentageOfQoute = Number(((totalQuotesNumber - totalSalesNumber) / (totalQuotesNumber) * 100).toFixed(0));
          let percentageOfSales = 100 - percentageOfQoute
          let responseData = {
            totalSalesNumber,
            totalQuotesNumber,
            totalAllQuotesNumber,
            percentageOfQoute,
            percentageOfSales
          };
          delete req.requestType;
          this.returnData(req, res, resolve, reject, null, responseData);
        })
        .catch((err) => {
          delete this.request.requestType;
          this.returnData(req, res, resolve, reject, err, { 
            totalSalesNumber: 0, 
            totalQuotesNumber: 0,
            totalAllQuotesNumber: 0,
            percentageOfQoute: 0,
            percentageOfSales: 0,
          });
        });
    });
  }

  async ratioTeamQouteOverview(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.body.nest = true;
      this.request.body.rawNest = true;
      this.request.requestType = "return";
      let merchantId = this.request.headers.merchantid;
      let { startDate, endDate } = this.request.body;
      let whereCondition = {
        merchant_id: merchantId,
      };
    
      if (startDate && endDate) {
        whereCondition.created_at = {
          [Op.Op.between]: [startDate + " 00:00:00", endDate + " 23:59:59"]
        };
      }
    
      quotesTemplate
        .findAll({
          where: whereCondition,
        })
        .then(async (data) => {
          let salesOrder = [];
          let qoutesListing = [];
          let totalSalesNumber = 0;
          let totalQuotesNumber = 0;
          let totalAllQuotesNumber = 0;

    
          data.forEach((quote) => {
            qoutesListing.push(quote);
            
            if (quote.sales_order_status === 1) {
              salesOrder.push(quote);
            }
          });

          totalSalesNumber = salesOrder.length;
          totalQuotesNumber = qoutesListing.length;
          totalAllQuotesNumber = totalSalesNumber + totalQuotesNumber
          	
          let percentageOfQoute = Number(((totalQuotesNumber - totalSalesNumber) / (totalQuotesNumber) * 100).toFixed(0));
          let percentageOfSales = 100 - percentageOfQoute
          let responseData = {
            totalSalesNumber,
            totalQuotesNumber,
            totalAllQuotesNumber,
            percentageOfQoute,
            percentageOfSales
          };
          delete req.requestType;
          this.returnData(req, res, resolve, reject, null, responseData);
        })
        .catch((err) => {
          delete this.request.requestType;
          this.returnData(req, res, resolve, reject, err, { 
            totalSalesNumber: 0, 
            totalQuotesNumber: 0,
            totalAllQuotesNumber: 0,
            percentageOfQoute: 0,
            percentageOfSales: 0,
          });
        });
    });
  }

  
  async invoicesOverview(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.body.nest = true;
      this.request.body.rawNest = true;
      this.request.requestType = "return";
      let merchantId = this.request.headers.merchantid;
      let { startDate, endDate } = this.request.body;

      let whereCondition = {
        merchant_id: merchantId,
        recurring_invoice_id: {
          [Op.Op.ne]: null,
          [Op.Op.ne]: '',
        },
      };

      if (startDate && endDate) {
        whereCondition.created_at = {
          [Op.Op.between]: [startDate + " 00:00:00", endDate + " 23:59:59"],
        };
      }

      quotesTemplate
        .findAll({
          where: whereCondition,
          attributes: [
          'id','recurring_invoice_id','stage_name','stage_color',"client_name","created_at","payment"
          ],
          // group: ["stage_id"],
        })
        .then(async (data) => {
        
          await Promise.all(data.map(async (quote) => {
            let wherePaymentListingCondition = {
              quote_id: quote?.id,
              recurring_invoice_id: {
                [Op.Op.ne]: null,
                [Op.Op.ne]: '',
              },
            };
          
            const quotesPaymentListingData = await quotesPaymentListing.findOne({ where: wherePaymentListingCondition });
            quote.stage_name = quotesPaymentListingData ? quotesPaymentListingData?.status : 'Pending';
            console.log(quotesPaymentListingData,"<?<??quotesPaymentListingData")
            quote.quotesPaymentListingData = quotesPaymentListingData;
          }));
          
          delete req.requestType;
          this.returnData(req, res, resolve, reject, null, data);
        })
        .catch((err) => {
          delete req.requestType;
          this.returnData(req, res, resolve, reject, err, {});
        });
    });
  }

  async PaymentListing(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      this.request.body.nest = true;
      this.request.body.rawNest = true;
      this.request.requestType = "return";
      let merchantId = this.request.headers.merchantid;
      let { startDate , endDate } = this.request.body;
      let dailyData = {};
      let startDateData = new Date();
      let endDateData = new Date();
      startDateData.setDate(endDateData.getDate() - 6);

      let whereCondition = {
        merchant_id: merchantId,
        status:'paid'
      };

      
      if (startDate && endDate) {
        let startDateDataItem = new Date(startDate);
        let endDateDataItem = new Date(endDate);
        startDateDataItem.setUTCHours(9, 1, 11, 735);
        endDateDataItem.setUTCHours(9, 1, 11, 735);

         startDateData = startDateDataItem;
         endDateData = endDateDataItem;
         startDateData.setDate(endDateData.getDate() - 6);
        whereCondition.created_at = {
          [Op.Op.between]: [startDate + " 00:00:00", endDate + " 23:59:59"],
        };
      }


      for (let i = 0; i < 7; i++) {
        const dateKey = new Date(startDateData);
        dateKey.setDate(startDateData.getDate() + i);
        const formattedDate = dateKey.toISOString().split('T')[0];
        dailyData[formattedDate] = 0;
      }

      quotesPaymentListing
        .findAll({
          where: whereCondition,
        })
        .then(async (data) => {
  
          // Process data to calculate daily sums and total sum
          data.forEach((item) => {
            const dateKey = item.created_at.toISOString().split('T')[0];
            if (!dailyData[dateKey]) {
              dailyData[dateKey] = 0;
            }
            dailyData[dateKey] += parseFloat(item.total_amount);
          });
  
          const result = {
            dailyData
          };
        
          
          delete req.requestType;
          this.returnData(req, res, resolve, reject, null, result);
        })
        .catch((err) => {
          delete req.requestType;
          this.returnData(req, res, resolve, reject, err, {});
        });
    });
  }

  }
  
