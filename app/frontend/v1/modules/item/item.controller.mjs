'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import { Bundle } from '../bundle/bundle.model.mjs';
import { Comment } from '../comment/comment.model.mjs';
import { WareHouse } from '../wareHouse/warehouse.model.mjs';
import { Item } from './item.model.mjs';
import { ItemBundle } from './item_bundle.model.mjs';
import { ItemComment } from './item_comment.model.mjs';
import { ItemImage } from './item_image.model.mjs';
import { ItemPrice } from './item_price.model.mjs';
import { ItemPriceTax } from './item_price_tax.model.mjs';
import { ItemAdditionalDetails } from './itemAdditionalDetails.model.mjs';
import { ItemAdditionalDetailsValue } from './itemAdditionalDetailsValue.model.mjs';
import { ItemWareHouse } from './item_warehouse.model.mjs';
import { SubItem } from './sub_item.model.mjs';
import { Category } from '../category/category.model.mjs';
import { SubCategory } from '../subCategory/subcategory.model.mjs';
import { AppConstant } from '../../common/utilities/app.constants.mjs';
import { Taxes } from '../taxes/taxes.model.mjs';
import { CustomValues } from '../customValues/customValues.model.mjs';
import { itemsCustomFieldDatas } from './itemsCustomFieldData.model.mjs';
import { ItemsCustomFieldValues } from './itemsCustomFieldValues.model.mjs';
import Bull from "bull";
import fs from 'fs';
import { MerchantUploadFile } from '../merchantUploadFile/merchantUploadFile.model.mjs';
import { MerchantUser } from '../../modules/merchantUser/merchantUser.model.mjs'
import { Merchant } from '../../modules/merchant/merchant.model.mjs'
import App from '../../../../../app.mjs'
import {ItemUploaded} from '../item/item_upload.model.mjs';
import { itemsCustomFields } from './items_custom_fields.model.mjs';


/**
 * A class that can return the number 10
 */
export default class ItemController extends Common {
  constructor() {
    super(Item);
    this.index = this.index.bind(this);
    this.create = this.create.bind(this);
    this.update = this.update.bind(this);
    this.view = this.view.bind(this);
    this.delete = this.delete.bind(this);
    this.uploadItemImage = this.uploadItemImage.bind(this);
    this.viewPath = '../app/frontend/v1/view/pages/item';
  }

  /**
   * Item List
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  index(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;

      this.request.body.include = [
        {model:ItemsCustomFieldValues},
        { model: ItemImage, attributes: ['id', 'image'] },
        { model: ItemPrice, attributes: ['id', 'price'] },
        { model: ItemPriceTax, attributes: ['id', 'taxe_value'] },
        { model: ItemAdditionalDetails, attributes: ['id', 'variantName'] },
        { model: Bundle, attributes: ['id', 'title'], through: { attributes: ['hide_price'] } },
        { model: Comment, attributes: ['id', 'title'] },
        { model: WareHouse, attributes: ['id', 'name'], through: { attributes: ['items'] } },
        { model: Item, as: 'childitems', attributes: ['id', 'name'] },
        { model: Category, attributes: ['id', 'name'] },
        { model: SubCategory, attributes: ['id', 'name'] },
      ];
      
      this.request.body.nest = true;
      this.request.body.rawNest = true;
      this.request.requestType = 'return';
      this.request.body.filter = {
        merchantId: this.request.headers.merchantid
      }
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
   * Item Insert
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  create(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      if (req.body && req.body.data && typeof req.body.data === "string") {
        this.request.body = JSON.parse(req.body.data);
      }
      this.request.requestType = 'return';
      var IBundle = Item.hasMany(ItemBundle);
      var IComment = Item.hasMany(ItemComment);
      var ISubI = Item.hasMany(SubItem);
      var IImage = Item.hasMany(ItemImage);
      var IPrice = Item.hasMany(ItemPrice);
      var IPriceTax = Item.hasMany(ItemPriceTax);
      // var IAdditionalDetails = Item.hasMany(ItemAdditionalDetails,  );
      var IWareHouse = Item.hasMany(ItemWareHouse);
      this.request.body.include = [IBundle, IComment, ISubI, IImage, IPrice, IPriceTax, { model: ItemAdditionalDetails, include: [ItemAdditionalDetailsValue] }, IWareHouse,];
      super.create(this.request, this.response).then(async (data) => {
        let item_comments = []
        await Comment.bulkCreate(this.request.body.comments,{ returning: true }).then(async(res)=>{
          res.forEach(element => {
            item_comments.push({
              commentId: element?.dataValues?.id,
              itemId: data?.dataValues?.id,
            })
          });
          await ItemComment.bulkCreate(item_comments,{ returning: true })
        })
        delete this.request.requestType;
        this.returnData(req, res, resolve, reject, null, data);
      }).catch((err) => {
      
        this.returnData(req, res, resolve, reject, null, err);

      });;
    });
  }

  /**
   * Item Data
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  view(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      Item.hasMany(ItemImage);
      itemsCustomFieldDatas.hasMany(itemsCustomFields)
      this.request.body.include = [
        { model: itemsCustomFieldDatas, include: [{ model: itemsCustomFields, attributes: ["id", "name", "order"] }] },
        { model: ItemImage, attributes: ['id', 'image','images_order','item_id','created_at'] },
        { model: ItemPrice, attributes: ['id', 'price', 'min_price', 'currency_id', 'discount', 'advance_unit_cal', 'sales_commission', 'sales_comm_type', 'fix_cost_per_unit'] },
        { model: ItemPriceTax, include: CustomValues },
        { model: ItemAdditionalDetails, include: ItemAdditionalDetailsValue },
        { model: Bundle, attributes: ['id', 'title'], through: { attributes: ['hide_price'] } },
        { model: Comment, attributes: ['id', 'title'], through: { attributes: [] } },
        { model: WareHouse, attributes: ['id', 'name'], through: { attributes: ['items'] } },
        { model: Item, as: 'childitems', attributes: ['id', 'name', 'code','unit_quantity','item_color','item_service_type','inventory','track_inventory'], through: { attributes: [] } },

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
   * Goal Update
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
 update(req, res) {
  return new Promise(async (resolve, reject) => {
    try {
      this.request = req;
      this.response = res;
  
  
      const file = this.request.files;
      const isQuote = this.request?.body?.type === 'quote';
      const bucketName = isQuote ? process.env.S3NOTEATTACHMENT : process.env.S3BUCKETPROFILE;
      const bucket = { Bucket: `${process.env.S3BUCKET}/${bucketName}` };
  
      if (!AppConstant.S3IMAGEUPLOAD) {
        // Upload file without public URL
        if (file && Object.keys(file).length > 0) {
          const fileUploadResponse = await super.fileUploadS3(file, bucket, bucketName, true);
          if (Array.isArray(fileUploadResponse) && fileUploadResponse.length > 0) {
            this.request.body['image'] = fileUploadResponse[0].filename;
          }
        }
      } else {
        // Upload file with public URL
        if (file && Object.keys(file).length > 0) {
          const fileUploadResponse = await super.fileUploadS3(file, bucket, process.env.S3PROFILEBUCKETURL, false);
  
          // Delete the old image if it exists
          if (this.request.body.image) {
            const params = {
              Bucket: `${process.env.S3BUCKET}/${bucketName}`,
              Key: this.request.body.image,
            };
            await super.deleteS3Image(params);
          }
  
          // Assign new uploaded image
          if (Array.isArray(fileUploadResponse) && fileUploadResponse.length > 0) {
            this.request.body['image'] = fileUploadResponse[0].filename;
          }
        }
      }
  
      // Prepare the response
      const data = { image: this.request.body.image || null };
      this.returnData(req, res, resolve, reject, null, data);
    } catch (error) {
      // Handle errors
      console.error('Error in file upload process:', error);
      this.returnData(req, res, resolve, reject, error);
    }
  });
  

}


  /**
   * Datele Item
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
          ItemBundle.destroy({ where: { item_id: id } });
          ItemImage.destroy({ where: { item_id: id } });
          ItemPrice.destroy({ where: { item_id: id } });
          ItemPriceTax.destroy({ where: { item_id: id } });
          ItemAdditionalDetails.destroy({ where: { item_id: id }, include: [ItemAdditionalDetailsValue] });
          ItemComment.destroy({ where: { item_id: id } });
          ItemWareHouse.destroy({ where: { item_id: id } });
          SubItem.destroy({ where: { item_id: id } });
          ItemUploaded.destroy({ where: { item_id: id } })

          delete this.request.requestType;
          this.returnData(req, res, resolve, reject, null, data);
        }).catch((err) => {
          console.log(err);
          this.returnData(req, res, resolve, reject, err, []);
        });
    });
  }
 

  async  formatFiles(files, merchantId, userId, item) {
    const formattedFiles = [];
  
    const timeStampInMs = new Date().getTime();
    // Function to process a single file
    const processFile = async (file) => {
      console.log(file.name,'file.name')
      const filename = timeStampInMs + '_' + file.name.replace(' ', '_');
  
      try {
  
        // Create the database record
        const createItem = await MerchantUploadFile.create({
          name: file.path,
          status: 'pending',
          merchantId: merchantId,
          tag:filename,// using this to store filename
          module_name: 'items_image',
          merchant_user_id: userId,
          file_link: item.id, // using this to store item id
          selected_column:file.name,
          action:item.name
        });  
        formattedFiles.push(createItem);
      } catch (err) {
        // Handle errors here
        console.error(err);
      }
    };
  
    // Check if 'files' is an array or an object
    if (Array.isArray(files)) {
      // If 'files' is an array, iterate through each element
      await Promise.all(files.map(processFile));
    } else if (typeof files === 'object') {
      // If 'files' is an object, process it as a single file
      await processFile(files);
    }
  
    return formattedFiles;
  }
  async uploadItemImage(req, res) {
    if(req?.body?.type =='Quote'){
      try {
        let object = {
          "fromMerchantId": req.body.merchant_id,
          "toMerchantId":  req.body.merchant_id,
          "moduleId": req.body.invoice_id,
          "module":"quote_module",
          "description": `This Quote ${req.body.quote_id} ${req.body.status}`,
          "read_by": req.headers['x-user-id']
        }
        await this.createNotification(object, req);
      } catch (Error){
        console.log(Error)
      }
      App.emitCustomEvent('jobProgress',{moduleId: req.body.invoice_id, merchant_id:req.body.merchant_id, user_id:req.body.user_id,status:req.body.status,invoice_id:req.body.invoice_id,signature_image:req.body.signature_image,quote_id:req?.body?.quote_id,template_id:req?.body?.template_id })
      res.json({ "status": 200, "message": "Your Request is in process please wait for some time." });

  
    }
   else if(req?.body?.type =='eQuote'){
    console.log(req?.body,'req?.bodyreq?.bodyreq?.bodyreq?.bodykkkkkkkkk')
      try {
        let object = {
          "fromMerchantId": req.body.merchant_id,
          "toMerchantId":  req.body.merchant_id,
          "moduleId": req.body.eQuote_id,
          "module":"eQuote_module",
          "description": `This eQuote ${req.body.eQuote_id} Assigned by you`,
          "read_by": req.body.user_id
        }
        console.log(object,'objectobjectobjectobjectobjectobject')
        await this.createNotification(object, req);
      } catch (Error){
        console.log(Error)
      }
      App.emitCustomEvent('jobProgress',{ merchant_id:req.body.merchant_id, user_id:req.body.user_id,status:req.body.status,invoice_id:req.body.invoice_id,signature_image:req.body.signature_image,quote_id:req?.body?.quote_id,template_id:req?.body?.template_id })
      res.json({ "status": 200, "message": "Your Request is in process please wait for some time." });

  
    }
    
    else{
      this.request = req;
      this.response = res;
      const file = this.request.files;
      let merchantId = req.headers.merchantid;
      let agentId = req.headers["x-user-id"];
      let item =  JSON.parse(this.request.body.item)
      try{
        await this.formatFiles(file.files,merchantId,agentId,item)
             
    
        //check pending queues
        
         let progressQueue = await this.checkRuningQueueCount(merchantId, 'items_image');
         progressQueue = progressQueue.map((item) => item.dataValues);
         if (progressQueue.length ) {
           this.runQueue(progressQueue );
         }
       
    
       res.json({ "status": 200, "message": "Your Request is in process please wait for some time." });
    
      
        } catch (err) {
          console.log(err);
          res.json({ "status": 500, "message": "something went wrong" });
        }
    }
     


     

    
  }

  runQueue(progressQueue){
    const bucket = {
      Bucket: process.env.S3BUCKET + '/' + process.env.S3BUCKETPROFILE,
    };
  
    const myFirstQueue = new Bull('images_queue', process.env.ENV_REDIS_URL, {
      limiter: {
        max: 7, // max 7 jobs
        duration: 10000,  // 7 jobs / 10 sec
        bounceBack: true
      }
    });
    
    myFirstQueue.empty()
    progressQueue.forEach((object) => {
      myFirstQueue.add(object);
    });
console.log('llllll eeeeeeeee')
console.log(myFirstQueue,"myFirstQueue myFirstQueue myFirstQueue")

      //myFirstQueue.getJobCounts().then(res => console.log('Job Count:\n', res));
        myFirstQueue.process(async (job) => {
          job.progress(25);
     
         await  fs.readFile(job.data.name, async (err, data) => {
          console.log("data", data);

          if (err) {
            console.log(err);
          }
          const parsedData =  {
            Bucket: bucket.Bucket,
            Key: job.data.tag,
            Body: data,
            ACL: 'public-read'
          }
          
          const res  = await super.uploadFilesInBackground(parsedData,bucket);
          await Promise.resolve(res)
          job.progress(80);

         await  ItemImage.create({
           itemId: job.data.file_link,
           image: job.data.tag
          })
          job.progress(100);
          const { waiting, active, completed, failed, delayed } = await myFirstQueue.getJobCounts();
          //call next pending queues if exist
          if(waiting === 0 && active === 0 && delayed === 0){
            console.log( waiting, active, completed, failed, delayed,'bbbbbbvvvvvvvvvvvvvvv')
            this.checkFurtherPendingJobs(job.data.merchantId, "items_image");
  
          }
        })
  
        });
  
    
    
      myFirstQueue.on("failed", (job, result) => {
        job.remove();
        console.log(`Job failed with result ${result}`);
      });

     

      myFirstQueue.on("completed", async (job, result) => {
        await MerchantUploadFile.destroy({
          where: {
            tag: job.data.tag
          },
          force: true // This option will perform a hard delete
        });
        job.finished();
        job.remove();
        try {
          await fs.unlink(job.data.name);
          console.log(`File ${job.data.name} has been deleted.`);
        } catch (err) {
          console.error(`Error deleting file ${job.data.name}: ${err.message}`);
        }
        job.progress(50);

       
      });

       // Listen to job progress events
       myFirstQueue.on('progress', (jobId, progress) => {
        // Emit this progress data to the frontend using a WebSocket or an API
        console.log(progress,'progressData')
        App.emitCustomEvent('jobProgress',{ jobId, progress })
      });

  }

  //Send Email to user
  // async sendQueueEmail(userId, merchantId, uploadModuleId, moduleName,imageName,itemName) {

  //   let billingAdd = "";

  //   const userInfo = await MerchantUser.findOne({
  //     where: {
  //       id: userId
  //     }
  //   });

  //   const merInfo = await Merchant.findOne({
  //     where: {
  //       id: merchantId
  //     },
  //     include: ['merchant_details']
  //   });

  //   // Notify user
  //   {
  //     if (merInfo.merchant_details && merInfo.merchant_details.length > 0) {
  //       billingAdd = merInfo.merchant_details[0]['billing_address'] != null ? merInfo.merchant_details[0]['billing_address'] : "";
  //     } else {
  //       billingAdd = "";
  //     }

  //     let object = {
  //       "fromMerchantId": merInfo.id,
  //       "toMerchantId": merInfo.id,
  //       "moduleId": uploadModuleId,
  //       "module": moduleName,
  //       "description":`Your Image (${imageName}) has been uploaded for this item (${itemName})` ,
  //     }

  //     const emailData = {};
  //     emailData.template = "B - Your Uploaded File is Ready in your Osmos CRM Workspace!";
  //     emailData.to = userInfo.email;
  //     emailData.templateProperties = {};
  //     emailData.templateProperties.account = {};
  //     emailData.templateProperties.person = {};

  //     emailData.templateProperties.person.firstName = userInfo.fname ? userInfo.fname : '' + ' ' + userInfo.lname ? userInfo.lname : '';
  //     emailData.templateProperties.person.company = merInfo.business_name;
  //     emailData.templateProperties.person.email = userInfo.email;
  //     emailData.templateProperties.account.mailingAddress = billingAdd;
  //     await this.sendEmail(emailData);

  //     await super.createNotification(object);
  //   }
  // }

  
  /** Auto re run queue if any request is present */
  async checkFurtherPendingJobs(merchantId, moduleName) {
    let progressQueue = await this.checkRuningQueueCount(merchantId, 'items_image' );
    console.log(progressQueue,'progressQueue vvvvvvvvvv')
    if(progressQueue.length){
      progressQueue = progressQueue.map((item) => item.dataValues);
      console.log(progressQueue,'progressQueueCount')
      if (progressQueue.length ) {

        this.runQueue(progressQueue );
      }
    }else{
      console.log('xxxxxxx zzzzzzzzz ',`get-latest-items-${merchantId}`)
      App.emitCustomEvent(`get-latest-items-${merchantId}`,{ refresh:true })

    }
   
  }
  /** Get pending requests */
  async checkRuningQueueCount(merchantId, moduleName) {
    return await MerchantUploadFile.findAll({ where: { "merchantId": merchantId, status: "pending", module_name: moduleName,deleted_at:null} });
  }

}
