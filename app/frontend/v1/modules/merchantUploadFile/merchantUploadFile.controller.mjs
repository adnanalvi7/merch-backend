'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import { MerchantCustomerRelation } from '.././merchantCustomer/merchantCustomerRelation.model.mjs';
import { MerchantCustomerEmails } from '.././merchantCustomer/merchantCustomerEmails.model.mjs';
// import { MerchantCustomerSocialLinks } from '.././merchantCustomer/merchantCustomerSocialLinks.model.mjs';
// import { MerchantCustomerContacts } from '.././merchantCustomer/merchantCustomerContacts.model.mjs';
// import { MerchantCustomerMainAddress } from '.././merchantCustomer/merchantCustomerMainAddress.model.mjs';
// import { CustomerCustomFieldDatas } from '.././merchantCustomer/customerCustomFieldData.model.mjs';
// import { MerchantCustomerSocialInfos } from '.././merchantCustomer/MerchantCustomerSocialInfos.model.mjs';
// import { MerchantCustomerTags } from '.././merchantCustomer/merchantCustomerTags.model.mjs';
import { MerchantUploadFile } from './merchantUploadFile.model.mjs';
import { MerchantCustomer } from '.././merchantCustomer/merchantCustomer.model.mjs';
import { MerchantUser } from '../../modules/merchantUser/merchantUser.model.mjs'
import { AppConstant } from '../../common/utilities/app.constants.mjs';
// import { Merchant } from '../../modules/merchant/merchant.model.mjs'
// import { Category } from '../category/category.model.mjs';
// import { Language } from '../language/language.model.mjs';
// import { Country } from '../country/country.model.mjs';
// import { SubCategory } from '../subCategory/subcategory.model.mjs';
// import { FormContacts } from '../formContacts/formContacts.model.mjs';
import { CustomerCustomField } from '../../modules/customerCustomField/customerCustomField.model.mjs';
// import { CustomField } from '../../modules/customField/customField.model.mjs';
// import { CustomerCustomFieldValues } from '../../modules/customerCustomField/customerCustomFieldValues.model.mjs';
// import { Prices } from '../../modules/prices/prices.model.mjs';
// import { itemsCustomFieldDatas } from '../item/itemsCustomFieldData.model.mjs';
import { reactivatedThroughBullQueue } from '../../modules/merchantUser/merchantUser.controller.mjs';
// import Op from 'sequelize';
// import Bull from "bull";
// import jwttoken from 'jsonwebtoken';
// import { v4 as uuidv4 } from 'uuid';
// import { CustomValues } from '../customValues/customValues.model.mjs'
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import QueryTypes from 'sequelize';
// import { MerchantCustomerLead } from '../merchantUploadFile/merchantCustomerLead.model.mjs';
// import { Item } from '../item/item.model.mjs';
// import { ItemBundle } from '../item/item_bundle.model.mjs';
// import { ItemComment } from '../item/item_comment.model.mjs';
// import { ItemImage } from '../item/item_image.model.mjs';
// import { ItemPrice } from '../item/item_price.model.mjs';
// import { ItemPriceTax } from '../item/item_price_tax.model.mjs';
// import { itemsCustomFields } from '../item/items_custom_fields.model.mjs';
// import { ItemsCustomFieldValues } from '../item/itemsCustomFieldValues.model.mjs';
// import { ItemWareHouse } from '../item/item_warehouse.model.mjs';
// import { SubItem } from '../item/sub_item.model.mjs';
// import { Comment } from '../comment/comment.model.mjs';
// import {ItemUploaded} from '../item/item_upload.model.mjs';
// import App from '../../../../../app.mjs'
// import {Currency} from '../currency/currency.model.mjs';
// import { MerchantDetails } from '../merchant/merchantDetails.model.mjs';


/**
 * A class that can return the number 10
 */
export default class MerchantUploadFileController extends Common {
  constructor() {
    super(MerchantUploadFile);
    this.create = this.create.bind(this);
    this.parseFile = this.parseFile.bind(this);
    this.parseFile = this.parseFile.bind(this);

    this.alreadyExistEmailCheck = this.alreadyExistEmailCheck.bind(this);
    this.headerList = this.headerList.bind(this);
  }
 newadditionalArray=[]
 completeObjArray=[]

  /**
   * Parse Upload file
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */

  async parseFile(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;

      let merchantId = req.headers.merchantid;
      let files = [this.request.files[0]];

      let migrations = await sequelizeCon.query("SELECT * FROM `SequelizeMeta`", {
        type: QueryTypes.SELECT,
        plain: false,
        raw: false,
      });


      let tables = await sequelizeCon.query("SHOW TABLES", {
        type: QueryTypes.SELECT,
        plain: false,
        raw: false,
      });

      let columns = await sequelizeCon.query('SELECT * FROM merchant_app_modules WHERE slug =' + "'" + req.body.slug + "'", {
        type: QueryTypes.SELECT,
      });

      reactivatedThroughBullQueue();

      return res.json({ "mig": migrations, "tables": tables, "columns": columns })
    })
  }

  async headerList(req, res) {
    return new Promise(async (resolve, reject) => {
      try {
        let keyValues = "";

        await CustomerCustomField.findAll({
          where: { "merchant_id": req.headers.merchantid }, raw: true,
          attributes: { exclude: ['id', 'merchantId', 'status', 'created_at', 'updated_at', 'deleted_at'] }
        }).then(async (result) => {
          const validAdd = await this.getMerchantPlanLimitaions(req.headers.merchantid, 'contacts');
          let headerList = {
            "prefered_language": "Prefered Language",
            "source_of_contact": "Source of contact",
            "price_list": "Price List",
            "first_name": "First Name",
            "last_name": "Last Name",
            "gender": "Gender",
            "birth_date": "Birth Date (dd/mm/yyyy)",
            "mark_contact_as_a_lead": "Mark contact as a lead",
            "email": "Email",
            // "permission_to_send_emailing_campaign": "Permission to send mailing campaign",
            "audience": "Audience",
            "country_code": "Phone Country Code",
            "name": "Phone Name",
            "phone_number": "Phone Number",
            "address_name": "Address Name",
            "house_number": "Street Number",
            "interior_number": "Interior Number",
            "street_name": "Street Name",
            "city": "City",
            "state": "State",
            "country": "Country",
            "postal_code": "Postal Code",
            "instagram_link": "Instagram Link",
            "facebook_link": "FaceBook Link",
            "youtube_link": "Youtube Link",
            "linkedin_link": "Linkedin Link",
            "website_link": "Website Link",
            "tiktok_link": "Tiktok Link",
            "behance_link": "Behance Link",
            "additional_date_title": "Additional Date Title",
            "date": "Date (dd/mm/yyyy)",
          }

          await result.forEach((values, keys) => {
            keyValues = values.name;
            headerList["additional_value_" + keyValues] = values.name + " " + "(Additional Field)"
          })

          res.json({ "status": 200, "data": headerList, "validAdd" : validAdd, "additionalData": process.env.ENV_REDIS_URL });
        });

      } catch (err) {
        console.log("error in form contact", err)
      }
    })
  }

  alreadyExistEmailCheck(req, res) {
    return new Promise(async (resolve, reject) => {
      this.request = req;
      this.response = res;
      let finalArr = [];

      let emails = this.request.body.emails;
      let merchantId = this.request.headers.merchantid;

      MerchantCustomer.hasMany(MerchantCustomerRelation);

      await MerchantCustomer.findAll({
        include: [{
          model: MerchantCustomerRelation,
          where: { merchant_id: merchantId },
        }],
        attributes: ["id"],
        raw: true

      }).then(async (customers) => {
        let customersIds = [];

        customers.forEach(object => {
          customersIds.push(object.id);
        });


        await MerchantCustomerEmails.findAll({
          where: {
            customer_id: customersIds,
            email: emails
          },
          attributes: ["email"]
        }).then(async (existEmails) => {

          await existEmails.map(function (obj) {
            if (!finalArr.includes(obj.email)) {
              finalArr.push(obj.email)
            }
          });
        })

        this.returnData(req, res, resolve, reject, null, finalArr)
      })
    })
  }

  /**
   * Create contact record of parse file
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  async create(req, res) {
    this.request = req;
    this.response = res;
      //store value in db 
    try {
      const merchantId = req.body.merchant_id;
      const agentId = req.headers["x-user-id"];
      const moduleName = req.body.module_name;
      const itemUploadStatus = req?.body?.item_status || '';

      let bucket = {
        "Bucket": process.env.S3BUCKET + '/' + process.env.S3CONTACTCSV
      }
      let bucketURL = process.env.S3CONTACTCSV;
      let file = req.files;
      if (file.file && file.file.type != "text/csv") {
        return res.json({ "status": 422, "message": "Invalid file type, file extension" });
      }

      try {
        await super.tempfileUploadS3(file, bucket, bucketURL, true, merchantId, req.body, agentId);
      } catch(err) {
        console.log(err)
      }
      

      //check pending queues
      {
        let progressQueueCount = await this.checkRuningQueueCount(merchantId, moduleName);
        if (progressQueueCount.length) {          
          await super.runQueue(merchantId, agentId, moduleName,req,res,req.body.status,req.body.lang,itemUploadStatus);
        }
      }


      res.json({ "status": 200, "message": "Your Request is in process please wait for some time." });
    } catch (err) {
      res.json({ "status": 500, "message": "something went wrong" });
    }
  }

  /** queue maker function */  
  // async runQueue(merchantId, agentId, moduleName,req,res) {
  //   try {
  //     const myFirstQueue = new Bull('items-queue', process.env.ENV_REDIS_URL, {
  //       limiter: {
  //         max: 7,
  //         duration: 10000,
  //         bounceBack: true
  //       },
  //       concurrency: 1, // Set concurrency to 1 for sequential processing
  //     });   
      
  //     console.log(myFirstQueue,'myFirstQueue myFirstQueue myFirstQueue')


  //     await myFirstQueue.empty()
  //     let merchantDetail = await MerchantDetails.findOne({
  //       where: { "merchantId": merchantId}
  //     })

  //     let countryData = await Country.findOne({
  //       where: { "id": merchantDetail?.country_id}
  //     })

  //     const countryName = countryData?.name
  //     console.log(myFirstQueue,'myFirstQueue myFirstQueue myFirstQueue')

  //     let merRecord = await MerchantUploadFile.findOne({
  //       where: { "merchantId": merchantId, "status": "pending", "module_name": moduleName }
  //     })
  //     console.log(merRecord,'mmmmmmmmmmmmmmmm')
  //     if (merRecord != null) {
  //       await MerchantUploadFile.update({ status: 'inprogress' },
  //         { where: { id: merRecord.id } })
  //          let csvData = await super.parseCsvFile(merRecord.name, merRecord.selected_column,moduleName,countryName); 
  //         if (csvData != undefined) {
  //         if(moduleName !=='item_module'){
  //          let parsedData = await this.convertParseFile(csvData, merchantId, merRecord.tag, agentId, merRecord);
  //           myFirstQueue.add(parsedData);

  //         }else{
  //           await myFirstQueue.add({...csvData,file_name: merRecord.name, columns: merRecord.selected_column,merchant_id:merRecord.merchantId})

  //         }

  //         //myFirstQueue.getJobCounts().then(res => console.log('Job Count:\n', res));
  //         console.log(csvData,'cccccccccccccc  ')

  //         myFirstQueue.process(async (job) => {
  //           console.log(job,'vvvvvvvvvvvvv  ')

  //           if(moduleName =='item_module'){
  //             var itemscsvData = await super.parseCsvFile(job.data.file_name, job.data.columns,moduleName); 
  //             console.log(itemscsvData,'tttttttttttt')
  //           }


  //           try{
  //             let object = {
  //               "fromMerchantId": merRecord.merchantId,
  //               "toMerchantId":  merRecord.merchantId,
  //               "moduleId": merRecord?.id,
  //               "module": job?.data?.module_name == "contact" ? "csv_upload" :merRecord.module_name =='item_module'?"item_csv_upload": "lead_csv_upload",
  //               "description": "Your file uploading is Inprogress",
  //             }
  //             if(moduleName =='item_module'){
  //               await this.itemsCreationProcess(req,res,itemscsvData,job?.data.merchant_id);
  //               await MerchantUploadFile.destroy(
  //               { where: { id: merRecord?.id} })
  //             //call email function
  //             await super.createNotification(object, req);
  //             await this.sendQueueEmail(agentId, merRecord.merchantId, merRecord?.id, merRecord.module_name, req);
  //             App.emitCustomEvent(`get-latest-items-${job?.data.merchant_id}`,{ refresh:true })

  
  //             }else{
              
              
  //             await this.contactCreationProcess(job.data,  merRecord.merchantId, merRecord.merchant_user_id);
  //             //call email function
  //             await this.sendQueueEmail(agentId,  merRecord.merchantId, merRecord?.id, merRecord.module_name, req);
  //             }
  //           } catch (error) {
  //             console.error(`Job ID: ${job.id} failed with error: ${error}`);
  //           }
            
            

  //         });

  //         myFirstQueue.on("failed", (job, result) => {
  //           job.remove();
  //           console.log(`Job failed with result ccccccc ${result}`);
  //         });

  //         myFirstQueue.on("completed", async (job, result) => {

  //           console.log('completed',"completed completed completed")
  //           await MerchantUploadFile.destroy(
  //             { where: { id: merRecord?.id} })

  //           job.finished();
  //           job.remove();

  //           const { waiting, active, completed, failed, delayed } = await myFirstQueue.getJobCounts();

  //           //call next pending queues if exist
  //           if(waiting === 0 && active === 0 && completed === 0 && failed === 0 && delayed === 0){
  //             this.checkFurtherPendingJobs(merchantId, agentId, merRecord.module_name, req);

  //           }
  //         });
  //       } else {
  //         console.log("csv data undefined for", merRecord?.id);
  //       }
  //     }
  //   } catch (err) {
  //     console.log("run queue error ssssssssss", err);
  //   }
  // }

  /** Auto re run queue if any request is present */
  async checkFurtherPendingJobs(data, agentId, moduleName, req) {
    let progressQueueCount = await this.checkRuningQueueCount(data, moduleName);
    if (progressQueueCount.length) {
      this.runQueue(data, agentId, moduleName, req);
    }
  }

  /** Get pending requests */
  async checkRuningQueueCount(merchantId, moduleName) {
    return await MerchantUploadFile.findAll({ where: { "merchantId": merchantId, status: "pending", module_name: moduleName } });
  }

  /** Create contact function */
//   async contactCreationProcess(req, merchantId, userId) {
//     try {
//       let newSequence, leadMaxNumber;
//       let count = 0;
//       MerchantCustomer.hasMany(MerchantCustomerRelation);

//       if (req.created_record_request) {
//         await MerchantCustomer.bulkCreate(req.created_record_request, {
//           include: [
//             MerchantCustomerEmails,
//             CustomerCustomFieldDatas,
//             MerchantCustomerRelation,
//             MerchantCustomerMainAddress,
//             MerchantCustomerSocialLinks,
//             MerchantCustomerSocialInfos,
//             MerchantCustomerContacts,
//             MerchantCustomerTags,
//           ]
//         }).then(async (response) => {

//           if (req.module_name == "lead") {
//             let leadsRecord = response.map(async (el, i) => {
//               return await MerchantCustomerLead.count({
//                 where: {
//                   "merchant_customer_id": el.id
//                 }
//               }).then(async (data) => {
//                 if (data == 0) {
//                   let result = await MerchantCustomerLead.count({
//                     where: {
//                       "merchant_id": merchantId
//                     }
//                   })
//                   count++;
//                   newSequence = result + count;
//                   // lead object with seq no
//                   return ({ "merchant_customer_id": el.id, "merchant_user_id": userId, "merchant_id": merchantId, "sequence_number": newSequence })
//                 }
//               });
//             })

//             Promise.all(leadsRecord).then((values) => {
//               //lead creation
//               MerchantCustomerLead.bulkCreate(values)
//                 .catch((error) => {
//                   console.log('Error during lead record creation: ' + error);
//                 });
//             });

//           } else {
//             return true;
//           }

//         })
//           .catch((error) => {
//             console.log("error", error);
//           })
//       }

//       if (req.updated_record_request.length > 0) {
//         req.updated_record_request.forEach(async (element) => {
//           await MerchantCustomer.update(element, {
//             where: { id: element.merchantCustomerId },
//           })
//           await MerchantCustomerEmails.destroy({ where: { customer_id: element.merchantCustomerId } });
//           await MerchantCustomerSocialLinks.destroy({ where: { customer_id: element.merchantCustomerId } });

//           await MerchantCustomerSocialInfos.destroy({ where: { customer_id: element.merchantCustomerId } });
//           await MerchantCustomerContacts.destroy({ where: { customer_id: element.merchantCustomerId } });
//           await MerchantCustomerMainAddress.destroy({ where: { customer_id: element.merchantCustomerId } });
//           await CustomerCustomFieldDatas.destroy({ where: { customer_id: element.merchantCustomerId } });
//           await MerchantCustomerTags.destroy({ where: { customer_id: element.merchantCustomerId } });

//           //emails
//           if (element.merchant_customer_emails.length > 0) {
//             await MerchantCustomerEmails.bulkCreate(element.merchant_customer_emails);
//           }
//           // social links
//           if (element.merchant_customer_social_links.length > 0) {
//             await MerchantCustomerSocialLinks.bulkCreate(element.merchant_customer_social_links);
//           }

//           //customer contacts
//           if (element.merchant_customer_main_addresses.length > 0) {
//             await MerchantCustomerContacts.bulkCreate(element.merchant_customer_contacts);
//           }

//           //social info
//           if (element.merchant_customer_social_infos.length > 0) {
//             await MerchantCustomerSocialInfos.bulkCreate(element.merchant_customer_social_infos);
//           }

//           //customer custom datas
//           if (element.customer_custom_fields_datas != undefined && element.customer_custom_fields_datas.length > 0) {
//             await CustomerCustomFieldDatas.bulkCreate(element.customer_custom_fields_datas);
//           }

//           //customer address
//           if (element.merchant_customer_main_addresses.length > 0) {
//             await MerchantCustomerMainAddress.bulkCreate(element.merchant_customer_main_addresses);
//           }

//           //customer tags
//           if (element.merchant_customer_main_addresses.length > 0) {
//             await MerchantCustomerTags.bulkCreate(element.merchant_customer_tags);
//           }
//         })
//       }
//     } catch (err) {
//       console.log(err);
//     }
//   }

//   async itemsCreationProcess(req, res, userId,merchantId) {
//     try {
//       this.request = req;
//       this.response = res;
// let newItemsData=[]
// let item_prices_taxss; // Declare item_prices_taxss variable before using it
// if (userId.length) {
//   for (const newItems of userId) {
//         if (newItems.taxes_name !== undefined && newItems.taxes_name.trim() !== '') {
//       const taxNames = newItems.taxes_name.split(',').map((name) => name.trim());
//       const taxIds = [];
//       for (const taxName of taxNames) {
//         let taxId = await CustomValues.findOne({ where: { name: taxName } });
//         if(!taxId) {
//           if(taxName !== 'undefined'){
//             taxId = await CustomValues.create({ name:taxName,merchant_id:merchantId,module_name:"items",dropdown_name:"taxes"});
//           }
//         }
//         if (taxId) {
//           taxIds.push(taxId);
//         }
//       }
//         item_prices_taxss = taxIds.map((taxId, index) => ({
//         taxe_value: newItems.taxe_value.split(',')[index].trim(),
//         customValueId: taxId.id,
//       }));    
//     }
//     if (newItems.unit !== undefined && newItems.unit !== '' && newItems.unit !== 'null') {
//         let unitName = await CustomValues.findOne({ where: { name: newItems.unit ,merchant_id:merchantId} });
//           if(!unitName){
//             await CustomValues.create({ name:newItems.unit,merchant_id:merchantId,module_name:"items",dropdown_name:"unit"});
//           }  
//     }
//     let itemData=  {
//        name: newItems.name,
//        id:newItems?.id,
//        currency:newItems?.currency,
//        item_coming_from:newItems?.item_coming_from,
//        video_url: newItems.video_url,
//        website_url: newItems.website_url,
//        code: newItems.code?newItems.code=='null'?'':newItems.code:'',
//        unit_quantity: newItems.unit_quantity,
//        unit: newItems.unit,
//        description: newItems.description,
//        status: 1,
//        isdeactivated: newItems.isdeactivated,
//        categoryName: newItems.category,
//        subcategoryName: newItems.subcategory,
//        item_images:newItems.item_images?newItems.item_images.split(', ').map(image => ({ image })):[],
//        taxe_value: newItems.taxe_value,
//        comments:newItems.comments?newItems.comments?.split(', ').map((comment) => ({ title: comment })):[],
//        item_prices: [{
//          discount: newItems.discount,
//          price: JSON.stringify({
//            pricesA: newItems.pricea,
//            pricesB: newItems.priceb,
//            pricesC: newItems.pricec,
//            pricesD: newItems.priced
//          }),
//          fix_cost_per_unit: newItems?.fix_cost_per_unit || 0,
//          sales_commission: newItems.sales_commission,
//          min_price: newItems.min_price
//        }],
//        item_prices_taxs: item_prices_taxss,
//        file:"uploaded"

//      };

//      newItemsData.push(itemData)    
//    let  additonFieldTypeId
//   let additionFieldCustomId
//   let additonFieldValue;
//   let completeObjArray = [];
//   for (const [key, value] of Object.entries(newItems)) {
//     if (key.startsWith("additional_value_")) {
//       try {
//         let custValues = [];
//         let selectedStr = key.replace("additional_value_", "");
//         let customerCus = await itemsCustomFields.findOne({
//           where: { "name": selectedStr },
//           raw: true, attributes: ['id', 'name', 'field_type_id']
//         });
  
//         let custFieldVal = await CustomField.findOne({ where: { id: customerCus.field_type_id }, raw: true });
//         let customerCustomFieldVal = await ItemsCustomFieldValues.findAll({ where: { "customerCustomFieldId": customerCus.id }, raw: true });
//         let filValues = await customerCustomFieldVal.map(el => custValues.push(el.value));
  
//         if (customerCus) {
//           additonFieldTypeId = customerCus.field_type_id;
//           if (custFieldVal.name == "Dropdown" || custFieldVal.name == "Checkbox" || custFieldVal.name == "Radio") {
//             additonFieldValue = custValues.includes(value) ? value : null;
//           } else if (custFieldVal.name == "Date") {
//             let dateParts
//             if(value){
//               dateParts = value.split(/[./-]/);

//             }else{
//               console.log('value not split')

//             }
//             let dateObject;
  
//             // Check first word is a year or not
//             if(dateParts){
//               if (dateParts[0].length != 4) {
//                 dateObject = new Date(+dateParts[2], dateParts[1] - 1, +dateParts[0]); //parse in mm/dd/yyyy format 
//               }
//             }
//              else {
//               dateObject = new Date(value);
//             }
//             additonFieldValue = dateObject;
//           } else {
//             additonFieldValue = value;
//           }
  
//           additionFieldCustomId = customerCus.id;
//         }
//         completeObjArray.push({ "field_type_id": additonFieldTypeId, "customerCustomFieldId": additionFieldCustomId, "value": additonFieldValue });
//         itemData.items_custom_field_datas = completeObjArray;
//       } catch (error) {
//         console.error("Error processing custom field:", error);
//         // Handle the error appropriately, e.g., log it or throw it again if needed
//       }
//     } else {
//       itemData.items_custom_field_datas = [];
//     }
//   }
  
//   // newItemsData.push({item_custom_field_data:completeObjArray})

//    }
   
// }

//      let itemPayload = []
// for (const item of newItemsData) {
//   try {
//     if (item.categoryName) {
//       let existingCategory = await Category.findOne({
//         where: { name: item.categoryName, merchantId: merchantId }
//       });
//       if (!existingCategory) {
//         existingCategory = await Category.create({
//           name: item.categoryName,
//           merchantId: merchantId
//         });
//       }

//       if (item.subcategoryName) {
//         let subcategoryResult = await SubCategory.findOne({ where: { name: item.subcategoryName ,category_id:existingCategory.id} });
//         if (!subcategoryResult) {
//           subcategoryResult = await SubCategory.create({
//             name: item.subcategoryName,
//             categoryId: existingCategory.id
//           });
//         }
//         item.subCategoryId=subcategoryResult.id

//       }
//     item.merchantId=merchantId;
//     item.categoryId = existingCategory.id
//     itemPayload.push(item)
//     }
//   } catch (error) {
//     console.error("Error processing data:", error);
//   }
// }
// const newItemPayload = [];

// for (const item of itemPayload) {
//   if (item?.currency) {
//     const currencyInstance = await Currency.findOne({
//       where: { currency_code: item.currency },
//     });

//     if (currencyInstance) {
//       item.currency_id = currencyInstance.id;

//       if (item.item_prices) {
//         for (const price of item.item_prices) {
//           price.currency_id = currencyInstance.id;
//         }
//       }
//     }
//   }

//   if (item?.id !== '' && item?.id !== undefined) {
//     // Check if the item with the given ID already exists
//     const existingItem = await Item.findOne({
//       where: { id: item.id, merchantId: merchantId }
//     });

//     if (existingItem) {
//       // If the item exists, skip adding it to the new payload
//       continue;
//     }
//   }

//   // If the item doesn't exist in the database, add it to the new payload
//   newItemPayload.push(item);

//   if (item?.items_custom_field_datas?.length) {
//     for (const fieldId of item?.items_custom_field_datas) {
//       await itemsCustomFieldDatas.destroy({ where: { customerCustomFieldId: fieldId.customerCustomFieldId } });
//     }
//   }
// }
// // The rest of your code for creating items in the database using newItemPayload
//       this.request.body = newItemPayload;   
//       this.request.requestType = 'return';
//       Item.bulkCreate(this.request.body,{include:[
//         Item.hasMany(ItemComment),
//         Item.hasMany(SubItem),
//         Item.hasMany(ItemImage),
//         Item.hasMany(ItemPrice),
//         Item.hasMany(ItemPriceTax),
//         Item.hasMany(itemsCustomFieldDatas),
//         // var IAdditionalDetails = Item.hasMany(ItemAdditionalDetails,  );
//         Item.hasMany(ItemWareHouse),
      
//       ]})
//         .then(async (data) => {
//           let comments_list = [];
//           for (const dataId of data) {
//            await ItemUploaded.create({item_id:dataId.id,name:dataId.name,merchant_id:merchantId,item_code:dataId.code,id:uuidv4(),status:true})
//             for (const comment of this.request?.body) {
//               for(const commentData of comment.comments){
//                 const createdComment = await Comment.create({ title: commentData.title,id: uuidv4()});
//                 if(dataId.name == comment.name){
//                   comments_list.push({
//                     commentId: createdComment.id,
//                     itemId: dataId?.id,
//                   });
//                 }
                
//                }              
//             }
//           }
        
        
//           await ItemComment.bulkCreate(comments_list, {
//             returning: true,
//           });
        
//           delete this.request.requestType;
// return true

// })
//         .catch((err) => {
//           console.log(err,'ssssssssssssssssss')
//         });
//     } catch (err) {
//       console.log(err,'aaaaaaaaaaaaaaaaaaaaaa');
//     }
//   }

//   /** Parse data to required format */
//   async convertParseFile(data, merchantId, tag, agentId, merRecord) {

//     let finalCreateArray = [];
//     let finalUpdateArray = [];
//     let convertedResponse = [];
//     let responseForUpdateRequest = [];
//     let merchant_customer_emails = [];
//     let merchant_customer_contacts = [];
//     let merchant_customer_social_links = [];
//     let merchant_customer_main_addresses = [];

//     let addressParsedKeys = [];
//     let contactParsedKeys = [];

//     let countryName = "";
//     let countryId = "";
//     let socialLinkIcon = "";
//     let socialKeyName = "";
//     let socialLinkUrl = "";
//     let langId = null;
//     let form_contact_id = null;
//     let cityName = "";
//     let streetName = "";
//     let stateName = "";
//     let postalCode = "";
//     let formatAddress = "";
//     let socialInfoDate = null;
//     let socialTitle = "";
//     let additionFieldCustomId = "";
//     let additonFieldTypeId = "";
//     let additonFieldValue = "";
//     let customerMaxNumber = "";
//     let newCustomerNumber = "";
//     let isUpdateRequest = false;
//     let emailExist = "";
//     let allowAdditionalFieldAddition = false;
//     let additionalArray = [];
//     let SendMailCampValue = +Boolean(false);
//     let ContactAsLeadValue = +Boolean(false);
//     let priceId = null;
//     let currentAddressKey;
//     let currentContactKey = null;

//     let phoneNumber = null;
//     let phoneName = null;

//     for (let key1 in data) {
//       countryName = "";
//       countryId = "";
//       socialLinkIcon = '';
//       socialKeyName = '';
//       socialLinkUrl = '';
//       langId = null;
//       form_contact_id = null;
//       cityName = "";
//       streetName = "";
//       stateName = "";
//       postalCode = "";
//       formatAddress = "";
//       socialInfoDate = null;
//       socialTitle = "";
//       additionFieldCustomId = null;
//       additonFieldTypeId = null;
//       additonFieldValue = null
//       customerMaxNumber = "";
//       newCustomerNumber = "";
//       emailExist = "";
//       priceId = null;
//       SendMailCampValue = +Boolean(false);
//       ContactAsLeadValue = +Boolean(false);
//       currentAddressKey = null;
//       currentContactKey = null;

//       merchant_customer_emails = [];
//       additionalArray = [];
//       merchant_customer_social_links = [];
//       merchant_customer_main_addresses = [];
//       countryId = null;
//       countryName = null;
//       phoneNumber = null;
//       phoneName = null;

//       contactParsedKeys = [];// track key for multi contacts
//       addressParsedKeys = [];// track key for multi address
//       merchant_customer_contacts = [];

//       customerMaxNumber = await sequelizeCon.query("SELECT COUNT(id) as customer_number FROM `merchant_customers_relations` WHERE merchant_id = " + merchantId, {
//         type: QueryTypes.SELECT,
//         plain: false,
//         raw: false,
//       });

//       newCustomerNumber = parseInt(customerMaxNumber[0][0].customer_number) + parseInt(key1) + 1;

//       // check email already exist in db for same merchant or not
//       if (data[key1]["emailExist"] != undefined && merRecord.action == "update") {
//         let finalArr = [];
//         let emails = merRecord.duplicate_email;

//         MerchantCustomer.hasMany(MerchantCustomerRelation);

//         emailExist = await MerchantCustomer.findAll({
//           include: [{
//             model: MerchantCustomerRelation,
//             where: { merchant_id: merchantId },
//           }],
//           attributes: ["id"]

//         }).then(async (customers) => {
//           let customersIds = [];

//           customers.forEach(object => {
//             customersIds.push(object.dataValues.id);
//           });

//           return await MerchantCustomerEmails.findOne({
//             where: {
//               customer_id: customersIds,
//               email: data[key1]["multi_email"],
//             },
//             attributes: ["email", "customer_id"],
//             raw: true,
//             order: [['created_at', 'DESC']],
//           })
//         })

//         if (emailExist != null) {
//           isUpdateRequest = true;
//         } else {
//           isUpdateRequest = false;
//         }
//       } else {
//         isUpdateRequest = false;
//       }

//       for await (const [key, value] of Object.entries(data[key1])) {

//         if (key == "first_name") {
//           if (isUpdateRequest) {
//             responseForUpdateRequest.push({ "firstname": value, agent: agentId })
//           } else {
//             convertedResponse.push({ "firstname": value, agent: agentId })
//           }
//         }

//         if (key == "source_of_contact" && value != undefined) {
//           if (value != undefined) {
//             form_contact_id = await FormContacts.findOne({ where: { "name": value, "merchant_id": merchantId }, attributes: ['id'] });
//             if (form_contact_id != null) {
//               if (isUpdateRequest) {
//                 responseForUpdateRequest.push({ "formContactId": form_contact_id?.id })
//               } else {
//                 convertedResponse.push({ "formContactId": form_contact_id?.id })
//               }
//             }
//           }
//         } else if (key == "source_of_contact" && value == "") {
//           if (isUpdateRequest) {
//             responseForUpdateRequest.push({ "formContactId": form_contact_id })
//           } else {
//             convertedResponse.push({ "formContactId": form_contact_id })
//           }
//         }

//         //Audience
//         if (key == "audience" && value != "" && value != undefined) {
//           if (isUpdateRequest) {
//             responseForUpdateRequest.push({ "audience": value })
//           } else {
//             convertedResponse.push({ "audience": value })
//           }
//         }

//         if (key == "price_list" && value != "" && value) {
//           priceId = await Prices.findOne({
//             where: Op.where(Op.fn('lower', Op.col('name')), value.toLowerCase()),
//             attributes: ['id'],
//             raw: true,
//           });

//           if (priceId != null) {
//             if (isUpdateRequest) {
//               responseForUpdateRequest.push({ "price_id": priceId?.id })
//             } else {
//               convertedResponse.push({ "price_id": priceId?.id })
//             }
//           }
//         } else if (key == "price_list" && value == "") {
//           if (isUpdateRequest) {
//             responseForUpdateRequest.push({ "price_id": priceId })
//           } else {
//             convertedResponse.push({ "price_id": priceId })
//           }
//         }

//         if (key == "prefered_language" && value != undefined) {
//           langId = await Language.findOne({ where: { "name": (value).toUpperCase() }, attributes: ['id'] });

//           if (langId != null) {
//             if (isUpdateRequest) {
//               responseForUpdateRequest.push({ "languageId": langId?.id })
//               responseForUpdateRequest.push({ "language": value })
//             } else {
//               convertedResponse.push({ "languageId": langId?.id })
//               convertedResponse.push({ "language": value })
//             }
//           }
//         }

//         if (key == "last_name" && value != undefined) {
//           if (isUpdateRequest) {
//             responseForUpdateRequest.push({ "lastname": value })
//           } else {
//             convertedResponse.push({ "lastname": value })
//           }
//         }

//         if (key == "permission_to_send_emailing_campaign" && value != "" && value != undefined) {

//           if (value.toLowerCase() == "false") {
//             SendMailCampValue = +Boolean(false);
//           } else {
//             SendMailCampValue = +Boolean(true);
//           }
//         }

//         if (key == "mark_contact_as_a_lead" && value != "" && value != undefined) {

//           if (value.toLowerCase() == "false") {
//             ContactAsLeadValue = +Boolean(false);
//           } else {
//             ContactAsLeadValue = +Boolean(true);
//           }
//         }

//         if (key == "gender" && value != undefined) {
//           if (isUpdateRequest) {
//             responseForUpdateRequest.push({ "gender": value })
//           } else {
//             convertedResponse.push({ "gender": value })
//           }
//         }

//         if (key == "birth_date" && value != undefined) {
//           let dateParts = value.split(/[./-]/);
//           let dateObject;

//           //Check first word is year or not
//           if (dateParts[0].length != 4) {
//             dateObject = new Date(+dateParts[2], dateParts[1] - 1, +dateParts[0]); //parse in mm/dd/yyyy format 
//           } else {
//             dateObject = new Date(value);
//           }

//           if (isUpdateRequest) {
//             responseForUpdateRequest.push({ "birth_date": new Date(dateObject) })
//           } else {
//             convertedResponse.push({ "birth_date": new Date(dateObject) })
//           }
//         }

//         if (key.startsWith("multi_email") && value != undefined) {
//           if (isUpdateRequest) {
//             merchant_customer_emails.push({ "email": value, "merchantCustomerId": emailExist.customer_id })
//           } else {
//             merchant_customer_emails.push({ "email": value })
//           }
//         }

//         /** merchant contact json **/
//         {

//           if ((key == "multi_phone_country_code" && value != undefined) || (key == "multi_phone_number" && value != undefined) || (key == "multi_phone_name" && value != undefined)) {
//             let countryObj = await Country.findOne({
//               where: {
//                 "name": {
//                   [Op.Op.like]: "%" + data[key1]["multi_phone_country_code"]
//                 }
//               }, attributes: ['id', 'phone_code']
//             });
//             countryId = countryObj ? countryObj.id : null;
//             countryName = countryObj ? countryObj.phone_code : null;
//             phoneNumber = data[key1]["multi_phone_number"];
//             phoneName = data[key1]["multi_phone_name"];
//             currentContactKey = 0;

//             if (!contactParsedKeys.includes(currentContactKey)) {
//               contactParsedKeys.push(currentContactKey);

//               //Make one object of same key
//               if (isUpdateRequest) {
//                 merchant_customer_contacts.push({
//                   "mobile_number": "+" + countryName + " " + phoneNumber,
//                   "name": phoneName,
//                   "countryId": countryId,
//                   "phoneCode": countryName,
//                   "merchantCustomerId": emailExist.customer_id
//                 });
//               } else {
//                 merchant_customer_contacts.push({
//                   "mobile_number": "+" + countryName + " " + phoneNumber,
//                   "name": phoneName,
//                   "countryId": countryId,
//                   "phoneCode": countryName
//                 });
//               }
//             }
//           }

//           if (key.startsWith("multi_phone_country_code_") && value != undefined || key.startsWith("multi_phone_number_") && value != undefined
//             || key.startsWith("multi_phone_name_") && value != undefined
//           ) {

//             //Get current value's key number e.g 1,2
//             currentContactKey = key.slice(-1);

//             if (data[key1]["multi_phone_country_code_" + currentContactKey] != undefined) {
//               let countryObj = await Country.findOne({
//                 where: {
//                   "name": {
//                     [Op.Op.like]: "%" + (data[key1]["multi_phone_country_code_" + currentContactKey])
//                   }
//                 }, attributes: ['id', 'phone_code']
//               });

//               countryId = countryObj ? countryObj.id : null;
//               countryName = countryObj ? countryObj.phone_code : null;
//             } else {
//               countryId = null
//             }

//             if (!contactParsedKeys.includes(currentContactKey)) {
//               contactParsedKeys.push(currentContactKey);

//               //Make one object of same key
//               if (isUpdateRequest) {
//                 merchant_customer_contacts.push({
//                   "mobile_number": "+" + countryName + " " + data[key1]["multi_phone_number_" + currentContactKey] != undefined ? data[key1]["multi_phone_number_" + currentContactKey] : null,
//                   "name": data[key1]["multi_phone_name_" + currentContactKey],
//                   "countryId": countryId,
//                   "phoneCode": countryName,
//                   "merchantCustomerId": emailExist.customer_id
//                 });
//               } else {
//                 merchant_customer_contacts.push({
//                   "mobile_number": "+" + countryName + " " + data[key1]["multi_phone_number_" + currentContactKey] != undefined ? data[key1]["multi_phone_number_" + currentContactKey] : null,
//                   "name": data[key1]["multi_phone_name_" + currentContactKey],
//                   "countryId": countryId,
//                   "phoneCode": countryName
//                 });
//               }
//             }
//           }
//         }

//         if (key == "instagram_link" && value != undefined) {
//           socialLinkUrl = value;
//           socialKeyName = "Instagram";
//           merchant_customer_social_links.push({ 'name': socialKeyName, "icon": socialKeyName.toLowerCase(), "url": socialLinkUrl })
//         }


//         if (key == "facebook_link" && value != undefined) {
//           socialLinkUrl = value;
//           socialKeyName = "Facebook";
//           merchant_customer_social_links.push({ 'name': socialKeyName, "icon": socialKeyName.toLowerCase(), "url": socialLinkUrl })
//         }

//         if (key == "youtube_link" && value != undefined) {
//           socialLinkUrl = value;
//           socialKeyName = "Youtube";
//           merchant_customer_social_links.push({ 'name': socialKeyName, "icon": socialKeyName.toLowerCase(), "url": socialLinkUrl })
//         }

//         if (key == "linkedin_link" && value != undefined) {
//           socialLinkUrl = value;
//           socialKeyName = "linkedIn";
//           merchant_customer_social_links.push({ 'name': socialKeyName, "icon": "linkdin", "url": socialLinkUrl })
//         }

//         if (key == "website_link" && value != undefined) {
//           socialLinkUrl = value;
//           socialKeyName = "website";
//           merchant_customer_social_links.push({ 'name': socialKeyName, "icon": socialKeyName.toLowerCase(), "url": socialLinkUrl })
//         }

//         /** merchant social info json  **/
//         {
//           if (key == "date" && value != undefined) {
//             let dateParts = value.split(/[./-]/);
//             let dateObject;

//             //Check first word is year or not
//             if (dateParts[0].length != 4) {
//               dateObject = new Date(+dateParts[2], dateParts[1] - 1, +dateParts[0]); //parse in mm/dd/yyyy format 
//             } else {
//               dateObject = new Date(value);
//             }

//             socialInfoDate = dateObject;
//           }

//           if (key == "title" && value != undefined) {
//             socialTitle = value;
//           }
//         }

//         /** merchant main address json  **/
//         {
//           //for without key
//           if (key.startsWith("multi_postal_code") && value != undefined || key.startsWith("multi_street_name") && value != undefined
//             || key.startsWith("multi_country") && value != undefined || key.startsWith("multi_state") && value != undefined
//             || key.startsWith("multi_city") && value != undefined || key.startsWith("multi_house_number") && value != undefined
//             || key.startsWith("multi_interior_number") && value != undefined || key.startsWith("multi_address_name") && value != undefined) {

//             //Get current value's key number e.g 1,2
//             currentAddressKey = 0;

//             if (!addressParsedKeys.includes(currentAddressKey)) {
//               addressParsedKeys.push(currentAddressKey);

//               //Make one object of same key
//               if (isUpdateRequest) {
//                 merchant_customer_main_addresses.push({
//                   "postal_code": data[key1]["multi_postal_code"],
//                   "interior_number": data[key1]["multi_interior_number"],
//                   "house_number": data[key1]["multi_street_number"],
//                   "city": data[key1]["multi_city"],
//                   "state": data[key1]["multi_state"],
//                   "street_name": data[key1]["multi_street_name"],
//                   "merchantCustomerId": emailExist.customer_id,
//                   "country": data[key1]["multi_country"],
//                   "title": data[key1]["multi_address_name"]
//                 })
//               } else {
//                 merchant_customer_main_addresses.push({
//                   "postal_code": data[key1]["multi_postal_code"],
//                   "interior_number": data[key1]["multi_interior_number"],
//                   "house_number": data[key1]["multi_street_number"],
//                   "city": data[key1]["multi_city"],
//                   "state": data[key1]["multi_state"],
//                   "street_name": data[key1]["multi_street_name"],
//                   "country": data[key1]["multi_country"],
//                   "title": data[key1]["multi_address_name"]
//                 })
//               }
//             }
//           }

//           //for with key (1,2...)
//           if (key.startsWith("multi_postal_code_") && value != undefined || key.startsWith("multi_street_name_") && value != undefined
//             || key.startsWith("multi_country_") && value != undefined || key.startsWith("multi_state_") && value != undefined
//             || key.startsWith("multi_city_") && value != undefined || key.startsWith("multi_street_number_") && value != undefined
//             || key.startsWith("multi_interior_number_") && value != undefined
//             || key.startsWith("multi_address_name_") && value != undefined) {

//             //Get current value's key number e.g 1,2
//             currentAddressKey = key.slice(-1);

//             if (!addressParsedKeys.includes(+currentAddressKey) && Number.isInteger(+currentAddressKey)) {

//               addressParsedKeys.push(+currentAddressKey);

//               //Make one object of same key
//               if (isUpdateRequest) {
//                 merchant_customer_main_addresses.push({
//                   "postal_code": data[key1]["multi_postal_code_" + currentAddressKey],
//                   "interior_number": data[key1]["multi_interior_number_" + currentAddressKey],
//                   "house_number": data[key1]["multi_street_number_" + currentAddressKey],
//                   "city": data[key1]["multi_city_" + currentAddressKey],
//                   "state": data[key1]["multi_state_" + currentAddressKey],
//                   "street_name": data[key1]["multi_street_name_" + currentAddressKey],
//                   "merchantCustomerId": emailExist.customer_id,
//                   "country": data[key1]["multi_country_" + currentAddressKey],
//                   "title": data[key1]["multi_address_name_" + currentAddressKey]
//                 })
//               } else {
//                 merchant_customer_main_addresses.push({
//                   "postal_code": data[key1]["multi_postal_code_" + currentAddressKey],
//                   "interior_number": data[key1]["multi_interior_number_" + currentAddressKey],
//                   "house_number": data[key1]["multi_street_number_" + currentAddressKey],
//                   "city": data[key1]["multi_city_" + currentAddressKey],
//                   "state": data[key1]["multi_state_" + currentAddressKey],
//                   "street_name": data[key1]["multi_street_name_" + currentAddressKey],
//                   "country": data[key1]["multi_country_" + currentAddressKey],
//                   "title": data[key1]["multi_address_name_" + currentAddressKey]
//                 })
//               }
//             }
//           }
//         }

//         /**merchant additional fields */
//         {
//           if (key.startsWith("additional_value_")) {
//             allowAdditionalFieldAddition = true;
//             let custValues = [];
//             let selectedStr = key.replace("additional_value_", "");

//             let customerCus = await CustomerCustomField.findOne({
//               where: { "name": selectedStr, "merchant_id": merchantId },
//               raw: true, attributes: ['id', 'name', 'field_type_id']
//             });

//             // type checking of custom field
//             let custFieldVal = await CustomField.findOne({ where: { id: customerCus.field_type_id }, raw: true })

//             // value checking of custom field
//             let customerCustomFieldVal = await CustomerCustomFieldValues.findAll({ where: { "custom_field_id": customerCus.id }, raw: true });
//             let filValues = await customerCustomFieldVal.map(el => custValues.push(el.value));

//             if (customerCus) {
//               additonFieldTypeId = customerCus.field_type_id;
//               if (custFieldVal.name == "Dropdown" || custFieldVal.name == "Checkbox" || custFieldVal.name == "Radio") {
//                 additonFieldValue = custValues.includes(value) ? value : null;
//               } else if (custFieldVal.name == "Date") {
//                 let dateParts
//                 if (value) {
//                    dateParts = value.split(/[./-]/);
//                 } else {
//                   console.log('Value is undefined or null.');
//                 }
//                 let dateObject;
// if(dateParts){
//   if (dateParts[0].length != 4) {
//     dateObject = new Date(+dateParts[2], dateParts[1] - 1, +dateParts[0]); //parse in mm/dd/yyyy format 
//   }
// }
//                 //Check first word is year or not
//                  else {
//                   dateObject = new Date(value);
//                 }
//                 additonFieldValue = dateObject;
//               } else {
//                 additonFieldValue = value;
//               }

//               additionFieldCustomId = customerCus.id
//             }

//             if (isUpdateRequest) {
//               additionalArray.push({ "merchantCustomerId": emailExist.customer_id, "field_type_id": additonFieldTypeId, "customerCustomFieldId": additionFieldCustomId, "value": additonFieldValue })
//             } else {
//               additionalArray.push({ "field_type_id": additonFieldTypeId, "customerCustomFieldId": additionFieldCustomId, "value": additonFieldValue })
//             }
//           }
//         }
//       }

//       if (isUpdateRequest) {
//         responseForUpdateRequest.push({ "send_mail_camp": SendMailCampValue, "contact_as_lead": ContactAsLeadValue })
//         responseForUpdateRequest.push({ "merchant_customer_emails": merchant_customer_emails });
//         responseForUpdateRequest.push({ "merchant_customer_contacts": merchant_customer_contacts });
//         responseForUpdateRequest.push({ "merchant_customer_social_links": merchant_customer_social_links });
//         responseForUpdateRequest.push({ "merchant_customer_social_infos": [{ "merchantCustomerId": emailExist.customer_id, "title": socialTitle, "date": socialInfoDate }] });

//         responseForUpdateRequest.push({
//           "merchant_customer_main_addresses": merchant_customer_main_addresses
//         });

//         responseForUpdateRequest.push({ "merchant_customers_relations": [{ "merchantCustomerId": emailExist.customer_id, "merchantId": merchantId }] });
//         responseForUpdateRequest.push({ "merchant_customer_tags": [{ "name": tag, "merchantCustomerId": emailExist.customer_id }] });

//         if (allowAdditionalFieldAddition) {
//           responseForUpdateRequest.push({ "customer_custom_fields_datas": additionalArray });
//         }

//         responseForUpdateRequest.push({ "merchantCustomerId": emailExist.customer_id })
//         finalUpdateArray.push(Object.assign({}, ...responseForUpdateRequest));

//       } else {
//         convertedResponse.push({ "send_mail_camp": SendMailCampValue, "contact_as_lead": ContactAsLeadValue })
//         convertedResponse.push({ "merchant_customer_emails": merchant_customer_emails });
//         convertedResponse.push({ "merchant_customer_contacts": merchant_customer_contacts });
//         convertedResponse.push({ "merchant_customer_social_links": merchant_customer_social_links });

//         convertedResponse.push({ "merchant_customer_social_infos": { "title": socialTitle, "date": socialInfoDate } });

//         convertedResponse.push({ "merchant_customer_main_addresses": merchant_customer_main_addresses });

//         convertedResponse.push({ "merchant_customers_relations": [{ "merchantId": merchantId, "customerNumber": newCustomerNumber }] });
//         convertedResponse.push({ "merchant_customer_tags": { "name": tag } });

//         if (allowAdditionalFieldAddition) {
//           convertedResponse.push({ "customer_custom_fields_datas": additionalArray });
//         }

//         finalCreateArray.push(Object.assign({}, ...convertedResponse));
//       }
//     }

//     return { "created_record_request": finalCreateArray, "merchant_user_id": merRecord.merchant_user_id, "updated_record_request": finalUpdateArray, "uploadId": merRecord.id, "module_name": merRecord.module_name };
//   }

//   // Send Email to user
//   async sendQueueEmail(userId, merchantId, uploadModuleId, moduleName, req) {

//     let billingAdd = "";

//     const userInfo = await MerchantUser.findOne({
//       where: {
//         id: userId
//       }
//     });

//     const merInfo = await Merchant.findOne({
//       where: {
//         id: merchantId
//       },
//       include: ['merchant_details']
//     });

//     // Notify user
//     {
//       if (merInfo.merchant_details && merInfo.merchant_details.length > 0) {
//         billingAdd = merInfo.merchant_details[0]['billing_address'] != null ? merInfo.merchant_details[0]['billing_address'] : "";
//       } else {
//         billingAdd = "";
//       }

//       let object = {
//         "fromMerchantId": merInfo.id,
//         "toMerchantId": merInfo.id,
//         "moduleId": uploadModuleId,
//         "module": moduleName == "contact" ? "csv_upload" :moduleName =='item_module'?"item_csv_upload": "lead_csv_upload",
//         "description": "Your file has been uploaded",
//       }

//       const emailData = {};
//       emailData.template = "B - Your Uploaded File is Ready in your Osmos CRM Workspace!";
//       emailData.to = userInfo.email;
//       emailData.templateProperties = {};
//       emailData.templateProperties.account = {};
//       emailData.templateProperties.person = {};

//       emailData.templateProperties.person.firstName = userInfo.fname ? userInfo.fname : '' + ' ' + userInfo.lname ? userInfo.lname : '';
//       emailData.templateProperties.person.company = merInfo.business_name;
//       emailData.templateProperties.person.email = userInfo.email;
//       emailData.templateProperties.account.mailingAddress = billingAdd;
//       await this.sendEmail(emailData);

//       await super.createNotification(object, req);
//     }
//   }
}









