/* eslint-disable no-unused-vars */
/* eslint-disable max-len */
'use strict';
import * as ResponseModule from '../services/response.mjs';
import { AppConstant } from '../utilities/app.constants.mjs';
import Common from '../services/common.mjs';
import ejs from 'ejs';
import syncLoop from 'sync-loop';
import config from '../config/mailConfig.js';
import mv from 'mv';
import fs from 'fs';
import AWS from 'aws-sdk';
import Op from 'sequelize';
import sequelize from 'sequelize';
import path from 'path';
import moment from 'moment';
import gm from "gm";
import Stripe from 'stripe';
const im = gm.subClass({ imageMagick: false });
import csv from '@fast-csv/parse';
import { MerchantUploadFile } from '../../modules/merchantUploadFile/merchantUploadFile.model.mjs';
import { Notification } from '../../modules/notification/notification.model.mjs';
import { Merchant } from '../../modules/merchant/merchant.model.mjs';
import { Category } from '../../modules/category/category.model.mjs';
import { Language } from '../../modules/language/language.model.mjs';
import { Country } from '../../modules/country/country.model.mjs';
import { SubCategory } from '../../modules/subCategory/subcategory.model.mjs';
import { FormContacts } from '../../modules/formContacts/formContacts.model.mjs';
import { PlanPrice } from '../../modules/plan/planprice.model.mjs';
import { Addon } from '../../modules/addon/addon.model.mjs';
import { Plan } from '../../modules/plan/plan.model.mjs';
// import { MerchantCustomer } from '../../modules/merchantCustomer/merchantCustomer.model.mjs';
import { MerchantCustomerRelation } from '../../modules/merchantCustomer/merchantCustomerRelation.model.mjs';
import { MerchantCustomerQuotes } from '../../modules/merchantCustomerQuote/merchantCustomerQuote.model.mjs';
import { MerchantCustomerLeads } from '../../modules/merchantCustomerLead/merchantCustomerLead.model.mjs';
// import { Item } from '../../modules/item/item.model.mjs';
import { MerchantAddon } from '../../modules/merchant/merchantAddon.model.mjs';
import axios from 'axios';
import SendGrid from '@sendgrid/mail';
import SendGridClient from '@sendgrid/client'
import { Coupon } from '../../modules/coupon/coupon.model.mjs';
import { MerchantCouponCode } from '../../modules/merchant/merchantCouponCode.model.mjs';
import { CustomField } from '../../modules/customField/customField.model.mjs';
import { CustomerCustomFieldValues } from '../../modules/customerCustomField/customerCustomFieldValues.model.mjs';
import { itemsCustomFieldDatas } from '../../modules/item/itemsCustomFieldData.model.mjs';
import { MerchantUser } from '../../modules/merchantUser/merchantUser.model.mjs';
import { MerchantCustomerEmails } from '../../modules/merchantCustomer/merchantCustomerEmails.model.mjs';
import { MerchantCustomerSocialLinks } from '../../modules/merchantCustomer/merchantCustomerSocialLinks.model.mjs';
import { MerchantCustomerContacts } from '../../modules/merchantCustomer/merchantCustomerContacts.model.mjs';
import { MerchantCustomerMainAddress } from '../../modules/merchantCustomer/merchantCustomerMainAddress.model.mjs';
import { CustomerCustomFieldDatas } from '../../modules/merchantCustomer/customerCustomFieldData.model.mjs';
import { MerchantCustomerSocialInfos } from '../../modules/merchantCustomer/MerchantCustomerSocialInfos.model.mjs';
import { MerchantCustomerTags } from '../../modules/merchantCustomer/merchantCustomerTags.model.mjs';
import { MerchantCustomer } from '../../modules/merchantCustomer/merchantCustomer.model.mjs';
import { CustomValues } from '../../modules/customValues/customValues.model.mjs';
import QueryTypes from 'sequelize';
import Sequelize from 'sequelize';
import { MerchantCustomerLead } from '../../modules/merchantUploadFile/merchantCustomerLead.model.mjs';
import { Item } from '../../modules/item/item.model.mjs';
import { ItemBundle } from '../../modules/item/item_bundle.model.mjs';
import { ItemComment } from '../../modules/item/item_comment.model.mjs';
import { ItemImage } from '../../modules/item/item_image.model.mjs';
import { ItemPrice } from '../../modules/item/item_price.model.mjs';
import { ItemPriceTax } from '../../modules/item/item_price_tax.model.mjs';
import { itemsCustomFields } from '../../modules/item/items_custom_fields.model.mjs';
import { ItemsCustomFieldValues } from '../../modules/item/itemsCustomFieldValues.model.mjs';
import { ItemWareHouse } from '../../modules/item/item_warehouse.model.mjs';
import { SubItem } from '../../modules/item/sub_item.model.mjs';
import { Comment } from '../../modules/comment/comment.model.mjs';
import { ItemUploaded } from '../../modules/item/item_upload.model.mjs';
import App from '../../../../../app.mjs';
import { Currency } from '../../modules/currency/currency.model.mjs';
import { Prices } from '../../modules/prices/prices.model.mjs';
import { MerchantDetails } from '../../modules/merchant/merchantDetails.model.mjs';
import { MessageModule } from '../utilities/commonErrMessage.mjs';
import Bull from "bull";
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import { CustomerCustomField } from '../../modules/customerCustomField/customerCustomField.model.mjs';
// import { sequelizeCon } from '../services/sequelize.mjs';
import { v4 as uuidv4 } from 'uuid';
import iconv from 'iconv-lite';
import chardet from 'chardet';




// const iconv = require('iconv-lite');

const s3 = new AWS.S3({
  accessKeyId: process.env.S3AWS_ACCESS_KEY,
  secretAccessKey: process.env.S3AWS_SECRET_ACCESS_KEY,
});
/**
 * A class that can return the number 10
 */
export default class CommonController {
  /**
   * Create User
   * @param  {object} modal
   */
  constructor(modal) {
    this.request;
    this.response;
    this.Modal = modal;
    this.index = this.index.bind(this);
    this.update = this.update.bind(this);
    this.create = this.create.bind(this);
    this.view = this.view.bind(this); // findOne
    this.delete = this.delete.bind(this);
    this.findAll = this.findAll.bind(this);
    this.bulkUpdate = this.bulkUpdate.bind(this);
    this.checkDBDependacy = this.checkDBDependacy(this);
  }

  /**
   * @param  {object} req
   * @param  {object} res
   * Common Function for Create Record
   * @return {object} Promise
   */
  create(req, res) {
    return new Promise(async (resolve, reject) => {      
      const common = new Common();
      if (req.headers.merchantid) {
        req.body.merchantId = req.headers.merchantid
      }

      if (req.body.slug == true) {
        const slug = await common.slug(req.body.name, 'slug', null, this.Modal);
        req.body.slug = slug;
      }

      if (req.body.include) {
        this.Modal.create(req.body, { include: req.body.include }).then((data) => {
          this.returnData(req, res, resolve, reject, null, data);
        }).catch((err) => {
          this.returnData(req, res, resolve, reject, err, []);
        });
      } else {
        const dataModal = new this.Modal(req.body);
        dataModal.save().then((data) => {
          this.returnData(req, res, resolve, reject, null, data);
        }).catch((err) => {
          this.returnData(req, res, resolve, reject, err, []);
        });
      }
    });
  }

  /**
   * Retrieve and return all records from the database.
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  findAll(req, res) {
    return new Promise((resolve, reject) => {     
      let whereObj = {};
      if (this.request.reqArr) {
        whereObj = this.request.reqArr;
      }
      whereObj.status = { '$in': [0, 1] };
      this.Modal.find(whereObj).then((data) => {
        this.returnData(req, res, resolve, reject, null, data);
      }).catch((err) => {
        this.returnData(req, res, resolve, reject, err, []);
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
      let whereObj = {};
   
      // This condition special for dropdown data.
      if (req.body && req.body.selectedField &&
        Object.keys(req.body.selectedField).length > 0) {
        this.Modal.find(req.body.filter)
          .select(req.body.selectedField)
          .exec((err, data) => {
            this.returnData(req, res, resolve, reject, err, data);
          });
      } else {

        //if (req.body && req.body.length > 0) {
        if (req.body) {
          const whereObj = Common.prototype.createSearchPaginationArr(req.body, this.Modal.getSearchoOnFiled(), req.payload);
          if (whereObj.group) {  
            let query
            if (req?.body?.search != "") {
              query = {
                [Op.Op.or]: [{
                  "email": {
                    [Op.Op.like]: '%' + req?.body?.search + '%'
                  }
                }]
              };
            }else {
              query = req?.body?.search;
            }
            this.Modal.findAll(whereObj).then((data) => {
              if (data) {
                const responseData = data;
                req.totalcount = responseData.length;
                this.returnData(req, res, resolve, reject, null, responseData);
              } else {
                const responseData = [];
                req.totalcount = 0;
                this.returnData(req, res, resolve, reject, '', responseData);
              }
            })
          } else {
            this.Modal.findAndCountAll(whereObj).then((data) => {
              if (data && data.count > 0) {
                let responseData = data.rows;
                // if (whereObj.search) {
                //   responseData = responseData.slice(whereObj.offset1, whereObj.offset1 + whereObj.limit1);
                // }
                // req.totalcount = data.count;
                req.totalcount = req.recordCount ? req.recordCount : data.count;
                this.returnData(req, res, resolve, reject, null, responseData);
              } else {
                const responseData = [];
                req.totalcount = 0;
                this.returnData(req, res, resolve, reject, '', responseData);
              }
            })
          }
        } else {
          this.Modal.findAll({
            where: {
              status: { [Op.Op.in]: [0, 1] }
            }
          }).then((data) => {
            this.returnData(req, res, resolve, reject, null, data);
          }).catch((err) => {
            console.log(err);
            this.returnData(req, res, resolve, reject, err, []);
          });
        }
      }
    });
  }

  /**
  * Find a single record with a reference id.
  * @param  {object} resolve
  * @param  {object} reject
  * @param  {object} err
  * @param  {Array} data
  */
  async returnData(req, res, resolve, reject, err = null, data = [], extra = {}) {
    if (err) {
      reject(this.preparedPayload(req, res, err, extra, 0));
    } else {
      resolve(this.preparedPayload(req, res, data, extra, 1));
    }
  }

  /**
   * Retrieve and return all records based on where condition from the database.
   * @return  {object} Promise
   */
  findWhere() {
    return new Promise((resolve, reject) => {
      let whereObj = {};
      if (this.request.reqArr) {
        whereObj = this.request.reqArr;
      }
      this.Modal
        .findAll(whereObj).then((data) => {
          this.returnData(req, res, resolve, reject, null, data);
        }).catch((err) => {
          this.returnData(req, res, resolve, reject, err, []);
        });
    });
  }

  /**
   * Find a single record with a reference id.
   * @param  {object} req
   * @param  {object} res
   * @return {object} Promise
   */
  view(req, res) {
    return new Promise((resolve, reject) => {      
      const query = {
        where: {
          id: req.params ? req.params.id : '',
          status: { [Op.Op.in]: [0, 1] },
        }
      }
      if (req.body.where) {
        query.where = req.body.where;
      }
      if (req.body.include) {
        query.include = req.body.include;
      }
      if (req.body.raw) {
        query.raw = req.body.raw;
      }
      if (req.body.nest) {
        query.nest = req.body.nest;
      }
      this.Modal
        .findOne(query).then((data) => {
          this.returnData(req, res, resolve, reject, null, data);
        }).catch((err) => {
          this.returnData(req, res, resolve, reject, err, []);
        });
    });
  }

  /**
   * Find a single record with a where condition.
   * @return {object} Promise
   */
  findOneAndModify() {
    return new Promise((resolve, reject) => {
      let whereObj = {};
      if (this.request.reqArr) {
        whereObj = this.request.reqArr;
      }
      this.Modal.findOneAndUpdate(whereObj,
        this.request.body, {
        new: true,
        runValidators: true,
      })
        .then((data) => {
          resolve(data);
        }).catch((err) => {
          reject(err);
        });
    });
  }
  /**
  * Update a record identified by the reference id in the request
  * @param {object} req
  * @param {object} res
  * @return {object} Promise
  */
  update(req, res) {
    return new Promise((resolve, reject) => {      
      const query = {
        where: {
          id: req.body.id
        }
      }
      if (req.body.include) {
        this.Modal.update(req.body, { include: req.body.include, ...query }).then((data) => {
          this.returnData(req, res, resolve, reject, null, req.body);
        }).catch((err) => {
          this.returnData(req, res, resolve, reject, err, []);
        });
      } else {
        this.Modal.update(req.body, query)
          .then((data) => {
            if (data) {
              this.returnData(req, res, resolve, reject, null, req.body);
            } else {
              this.returnData(req, res, resolve, reject, null, data);
            }
          }).catch((err) => {
            console.log(err);
            this.returnData(req, res, resolve, reject, err, []);
          });
      }

    });
  }

  /**
  * Datele a record identified by the reference id in the request
  * @param {object} req
  * @param {object} res
  * @return {object} Promise
  */
  delete(req, res) {
    if (AppConstant.SOFTDELETE == true) {
      return new Promise((resolve, reject) => {
        try {
          req.body.status = 2;
          req.body.updated_date = new Date();
          req.body.deleted_at = new Date();
          let query;
          if (!req.body.filter) {
            query = {
              where: {
                id: req.params.id
              }
            }
            // if (req.payload && req.payload.userType == 2) {
            //   query = {
            //     where: {
            //       id: req.params.id
            //     }
            //   }
            // } else {

            // }
          } else {
            query = {
              where: req.body.filter
            }
          }

          this.Modal
            .update(req.body, query).then((data) => {
              this.returnData(req, res, resolve, reject, null, data);
            }).catch((err) => {
              this.returnData(req, res, resolve, reject, err, []);
            });
        } catch (error) {
          this.returnData(req, res, resolve, reject, error, []);
        }
      });
    } else {
      return new Promise((resolve, reject) => {
        try {
          this.Modal.destroy({ where: { id: req.params.id } })
            .then((data) => {
              this.returnData(req, res, resolve, reject, null, data);
            }).catch((err) => {
              this.returnData(req, res, resolve, reject, err, []);
            });
        } catch (error) {
          this.returnData(req, res, resolve, reject, err, []);
        }
      });
    }
  }

  /**
   * Prepared Send Payload
   * @param  {object} inputObj
   * @param  {boolean} success
   * @return  {object} res
   */
  preparedPayload(req, res, inputObj, extra = {}, success) {
    return new Promise((resolve, reject) => {
      if (success) {
        if (req.requestType && req.requestType === 'return') {
          resolve(inputObj);
        } else {
          ResponseModule.respSuccess(req, res, inputObj, [], extra);
        }
      } else {
        if (req.requestType && req.requestType === 'return') {
          reject(inputObj);
        } else {
          ResponseModule.respError(req, res, inputObj, extra);
        }
      }
    });
  }

  /**
  * BulkUpdate
  * @param {object} req
  * @param {object} res
  * @return  {object} res
  */
  bulkUpdate(req, res) {
    return new Promise((resolve, reject) => {
      // create array of id
      const criteria = {
        _id: {
          $in: req.ids || req.body.ids,
        },
      };
      // value update here
      const setValue = {};
      if (req.action == 'update' ||
        req.body.action == 'update') {
        setValue['status'] = req.value || req.body.value;
      }
      if (req.action == 'delete' ||
        req.body.action == 'delete') {
        setValue['status'] = req.value || req.body.value;
      }
      if (Object.keys(setValue).length > 0) {
        this.Modal
          .update(criteria, setValue, {
            multi: true,
          })
          .then((data, err) => {
            if (err) {
              this.returnData(req, res, resolve, reject, err, []);
            } else {
              this.returnData(req, res, resolve, reject, null, data);
            }
          });
      } else {
        this.returnData(req, res, resolve, reject, err, []);
      }
    });
  }

  /**
   * Get Count from modal
   * @param {object} whereObj
   * @return {object} Promise
   */
  getCount(whereObj) {
    let obj = {};
    return new Promise((resolve, reject) => {
      if (whereObj === '' || whereObj === undefined || whereObj === null) {
        obj = { status: { $in: [0, 1] } };
      } else {
        let flag = true;
        whereObj.filter((i, o, p) => {
          if (i.hasOwnProperty('$lookup')) {
            obj = whereObj;
            flag = false;
          }
          if (i.hasOwnProperty('$match') && flag) {
            obj = i.$match;
          }
        });
      }
      this.Modal.countDocuments(obj)
        .then((data) => {
          resolve(data);
        }).catch((err) => {
          reject(err);
        });
    });
  }

  /**
  * Get Slug from modal
  * @param {object} title
  * @param {object} fieldName
  * @param {object} id
  * @param {object} dataModal
  * @return {object} Promise
  */
  slug(title, fieldName, id = null, dataModal) {
    const slug = title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');
    const query = { status: 1 };
    query[fieldName] = new RegExp(slug, 'i');
    return new Promise((resolve, reject) => {
      dataModal.find(query).then((data) => {
        const originalSlug = slug;
        const latestSlug = this.recursiveSlug(data, originalSlug, slug, 0, id);
        resolve(latestSlug);
      }).catch((err) => {
        reject(err);
      });
    });
  }
  /**
   * Find a unique record with a object.
   * @return {object} Promise
   */
  checkUnique() {
    return new Promise((resolve, reject) => {
      let whereObj = {};
      if (this.request.reqObj) {
        whereObj = this.request.reqObj;
      }
      //whereObj['status'] = {$ne: 2};
      this.Modal.count(whereObj).then((data) => {
        resolve(data);
      }).catch((err) => {
        reject(err);
      });
    });
  }
  /**
  * Category recursive function
  * @param  {Array } data
  * @param  {String } originalSlug
  * @param  {String } slug
  * @param  {Number } number
  * @param  {String } id
  * @return {String } slug
  */
  recursiveSlug(data, originalSlug, slug, number, id) {
    if (id == null) {
      let flag = false;
      for (let i = 0; i < data.length; i++) {
        if (data[i].slug == slug) {
          flag = true;
        }

        if (flag && (i == (data.length - 1))) {
          number++;
          slug = originalSlug + '-' + number;
          return this.recursiveSlug(data, originalSlug, slug, number);
        }
      }
      return slug;
    } else {
      let flag = false;
      for (let i = 0; i < data.length; i++) {
        if (data[i].slug == slug && data[i].id != id) {
          flag = true;
        }

        if (flag && (i == (data.length - 1))) {
          number++;
          slug = originalSlug + '-' + number;
          return this.recursiveSlug(data, originalSlug, slug, number);
        }
      }
      return slug;
    }
  }


  /**
   * upload file in aws and local
   * @param {Array} file
   * @param {String} bucket
   * @param {String} bucketURL
   * @param {Boolean} acl
   * @return {object} Promise
   */
  fileUploadMulterS3(file = [], bucket, bucketURL, acl = null) {
    return new Promise((resolve, reject) => {
      if (AppConstant.S3IMAGEUPLOAD) {
        if (file.length > 0) {
          const imgArr = [];
          file.forEach((element) => {


            const timeStampInMs = new Date().getTime();
            const filename = timeStampInMs + '_' + element.originalname.replace(' ', '_');
            fs.readFile(element.path, (err, data) => {
              console.log("data", data);

              if (err) {
                reject(err);
              }
              const params = {
                Bucket: bucket.Bucket, // pass your bucket name
                Key: filename,
                Body: data,
              };
              if (acl != null) {
                params['ACL'] = 'public-read';
              }
              s3.putObject(params, function (s3Err, data) {
                if (s3Err) {
                  reject(s3Err);
                }
                const fileObj = {
                  'key': element.fieldname,
                  'filename': filename,
                  'filepath': bucketURL + filename,
                };
                console.log("pa", params);

                // this condition is in question
                // and answer image please dont remove
                if (bucket.flag == 'questionimage' ||
                  bucket.flag == 'answerimage') {
                  let obj;
                  if (bucket.flag == 'questionimage') {
                    obj = {
                      'image_path': filename,
                    };
                  }
                  if (bucket.flag == 'answerimage') {
                    obj = {
                      'image_original_name': element.originalname,
                      'image_path': filename,
                    };
                  }
                  imgArr.push(obj);
                } else {
                  imgArr.push(fileObj);
                }
                if (imgArr.length == file.length) {
                  console.log("imagF", imgArr);

                  resolve(imgArr);
                }
              });
            });
          });
        } else {
          resolve([]);
        }
      } else {
        const imgArr = [];
        for (let i = 0; i < file.length; i++) {
          const timeStampInMs = new Date().getTime();
          const filename = timeStampInMs + '_' + file[i].originalname.replace(' ', '_');
          const oldpath = file[i].path;
          const newpath = 'public/' + bucket.Bucket + '/' + filename;
          mv(oldpath, newpath, function (err) {
            if (err) throw err;
          });
          const fileObj = {
            'originalName': file[i].originalname,
            'filename': filename,
          };
          if (bucket.flag == 'questionimage' ||
            bucket.flag == 'answerimage') {
            let obj;
            if (bucket.flag == 'questionimage') {
              obj = {
                'image_path': filename,
              };
            }
            if (bucket.flag == 'answerimage') {
              obj = {
                'image_original_name': file[i].originalname,
                'image_path': filename,
              };
            }
            imgArr.push(obj);
          } else {
            imgArr.push(fileObj);
          }
        }
        resolve(imgArr);
      }
    });
  };
  /**
   * Get S3 signature URL
   * @param {Array} payload
   * @return {object} Promise
   */
  getS3SignatureUrl(payload) {
    // eslint-disable-next-line max-len
    return new Promise(function (resolve, reject) {
      const query = payload;
      AWS.config.update({
        accessKeyId: process.env.S3AWS_ACCESS_KEY,
        secretAccessKey: process.env.S3AWS_SECRET_ACCESS_KEY,
        region: process.env.S3REGION,
      });
      const s3 = new AWS.S3();
      const signedUrlExpireSeconds = 60 * 2880; // 12 hours ( 12 hours * 60 )
      if (query.file_name != null) {
        const params = {
          Bucket: query.bucket_name,
          Key: query.file_name,
          Expires: signedUrlExpireSeconds,
        };
        s3.getSignedUrl('getObject', params, function (err, url) {
          if (err) {
            reject(err);
          } else {
            resolve({
              data: url,
            });
          }
        });
      }
    });
  }
  /**
   * S3 delete URL
   * @param {Array} payload
   * @return {object} Promise
   */
  deleteS3Image(payload) {
    return new Promise(function (resolve, reject) {
      if (payload.Bucket && payload.Key) {
        s3.deleteObject(payload, function (err, data) {
          if (err) {
            reject(err);
          } else {
            resolve({
              data: true,
            });
          }
        });
      } else {
        resolve({
          data: false,
        });
      }
    });
  }
  /**
   * S3 Image resize
   * @param {Array} payload
   * @return {object} Promise
   */
  resizeImage(bucket, imgName, imgPath, widthString, heightString) {
    // Create the parameters for calling createBucket
    const getParams = {
      Bucket: bucket, // your bucket name,
      Key: imgPath + imgName, // path to the object you're looking for
    };
    return new Promise(function (resolve, reject) {
      s3.getObject(getParams, (err, data) => {
        if (err) {
          reject(err);
        }
        try {
          return im(data.Body)
            .resize(widthString, heightString)
            .toBuffer((error, buffer) => {
              if (error) {
                throw error;
              } else {
                // console.log('Buffer' + Buffer.isBuffer(buffer));
                resolve(buffer);
              }
            });
        } catch (error) {
          return error;
        }
      });
    });
  }

  // Image resize
  resizeImageLocal(bucket, imgName, imgPath, widthString, heightString) {
    const directoryPath = path.join(process.cwd(), 'public/ususbucket' + '/' + imgPath + imgName);
    return new Promise(function (resolve, reject) {
      const fileSystem = fs;
      const image = fileSystem.readFileSync(directoryPath, 'base64');
      // resolve(Buffer.from(image, 'base64'));
      try {
        // gm(Buffer.from(image, 'base64'))
        // .resize(widthString, heightString)
        // .toBuffer((error, buffer) => {
        //     if (error) {
        //         // console.log('error');
        //         reject(error);
        //     } else {
        //         // console.log('Buffer' + Buffer.isBuffer(buffer));
        //         resolve(buffer);
        //     }
        // });
        resolve(Buffer.from(image, 'base64'));
      } catch (error) {
        return error;
      }
    });
  }

  /**
  * reverse string
  * @param {String} str
  * @return {String} str
  */
  reverseString(str) {
    return str.split('').reverse().join('');
  }
  /**
   * send mail to smtp or Aws
   * @param {String} pathFile
   * @param {String} emailContent
   * @param {String} toMail
   * @param {String} subject
   * @param {String} bccAddress
   * @param {mixed} attachments
   * @return {object} Promise
   */
  sendMail(pathFile, emailContent, toMail, subject, bccAddress, attachments = null) {
    return new Promise(function (resolve, reject) {
      // const html = ejs.render('<%=username%>', {username: people});
      let replacetext = pathFile.replace('&lt;%=', '<%=');
      replacetext = replacetext.replace('%&gt;', '%>');
      replacetext = replacetext.replace('&lt;%=otpCode%&gt;', '<%=otpCode%>');
      replacetext = replacetext.replace('&lt;%=link%&gt;', '<%=link%>');
      replacetext = replacetext.replace('&lt;%=name%&gt;', '<%=name%>');
      replacetext = replacetext.replace('&lt;%=email%&gt;', '<%=email%>');
      replacetext = replacetext.replace('&lt;%=Phone%&gt;', '<%=Phone%>');
      replacetext = replacetext.replace('&lt;%=Message%&gt;', '<%=Message%>');
      replacetext = replacetext.replace('&lt;%=Website%&gt;', '<%=Website%>');
      replacetext = replacetext.replace('&lt;%=Type%&gt;', '<%=Type%>');
      replacetext = replacetext.replace('&lt;%=convenienceName%&gt;', '<%=convenienceName%>');
      replacetext = replacetext.replace('&lt;%=ward%&gt;', '<%=ward%>');
      replacetext = replacetext.replace('&lt;%=zoneName%&gt;', '<%=zoneName%>');
      replacetext = replacetext.replace('&lt;%=cityName%&gt;', '<%=cityName%>');
      replacetext = replacetext.replace('&lt;%=stateName%&gt;', '<%=stateName%>');
      const htmlData = ejs.render(replacetext, emailContent);
      const mailOptions = {
        from: AppConstant.smtpFrom || 'vipulpatel.vipul@gmail.com',
        to: toMail,
        subject: subject,
        html: htmlData,
      };
      if (attachments != null) {
        mailOptions.attachments = attachments;
      }
      config.transporter.sendMail(mailOptions, function (error, doc) {
        if (error) {
          reject(error);
        } else {
          resolve(true);
        }
      });
    });
  };
  /**
   * Find a single record with a reference.
   * @param  {object} req
   * @param  {object} res
   * @return {object} Promise
   */
  findOne(req, res) {
    return new Promise((resolve, reject) => {
      let whereObj = {};
      if (req.reqObj) {
        whereObj = req.reqObj;
      }
      this.Modal
        .findOne(whereObj).then((data) => {
          this.returnData(req, res, resolve, reject, null, data);
        }).catch((err) => {
          this.returnData(req, res, resolve, reject, err, []);
        });
    });
  }
  /**
   * Check weather entry has dependancy with relational table or not
   * In case database has dependancy then it will return true
   * Otherwise return false
   * @param {Array} arrTableFields
   * @param {Array} pkIds
   * @param {Boolean} check
   * @return {object} Promise
   */
  checkDBDependacy(arrTableFields, pkIds, check) {
    return new Promise(function (resolve, reject) {
      if (Array.isArray(arrTableFields) && arrTableFields.length == 0) {
        resolve({ 'success': pkIds, 'error': [] });
      } else if (Array.isArray(arrTableFields) &&
        arrTableFields.length > 0 && pkIds && pkIds.length > 0) {
        const successArr = [];
        const DependancyArr = [];
        // pkIds Loop
        syncLoop(pkIds.length, function (pkIdsLoop) {
          const i = pkIdsLoop.iteration();
          // arrTableFields Loop
          syncLoop(arrTableFields.length, function (arrTableFieldsLoop) {
            const j = arrTableFieldsLoop.iteration();
            const whereObj = {};
            if (check) {
              const date = new Date();
              date.setDate(date.getDate() - 1); // previous 1 week date
              whereObj.status = 'pending';
              whereObj.createdAt = { $gte: date };
            } else {
              whereObj.status = { $in: [0, 1] };
            }
            const Model = arrTableFields[j].tableName;
            whereObj[arrTableFields[j].fieldName] = pkIds[i];
            Model.find(whereObj).then((data) => {
              if (data.length == 0) {
                if ((j == (arrTableFields.length - 1))) {
                  successArr.push(pkIds[i]);
                  if (i == (pkIds.length - 1)) {
                    resolve({
                      'success': successArr,
                      'error': DependancyArr,
                    }); // Final Output
                  } else {
                    pkIdsLoop.next(); // Move to First Loop
                  }
                } else {
                  arrTableFieldsLoop.next(); // Move to Second Loop
                }
              } else {
                DependancyArr.push(pkIds[i]);
                if (i == (pkIds.length - 1)) {
                  resolve({
                    'success': successArr,
                    'error': DependancyArr,
                  }); // Final Output
                } else {
                  pkIdsLoop.next(); // Move to First Loop
                }
              }
            }).catch((err) => {
              reject(err);
            });
          });
        });
      } else {
        resolve({ 'success': [], 'error': [] });
      }
    });
  };

  /**
   * Find a single record with a reference name.
   * @param  {object} req
   * @param  {object} res
   * @return {object} Promise
   */
  findByNameGetId(req, res) {
    return new Promise((resolve, reject) => {
      this.Modal
        .findOne({
          'latitude': req.body.lat,
          'longitude': req.body.long,
          'status': { '$in': [0, 1] },
        }).then((data) => {
          this.returnData(req, res, resolve, reject, null, data);
        }).catch((err) => {
          this.returnData(req, res, resolve, reject, err, []);
        });
    });
  }
  /**
   * Send push notification
   * @param  {object} custId   
   * @param  {object} message   
   * @return {object} Promise
   */
  sendpushnotification(userId, messageId, name) {
    return Common.prototype.sendpushnotification(userId, messageId, name);
  }
  /**
   * Send push notification
   * @param  {object} custId   
   * @param  {object} message   
   * @return {object} Promise
   */
  sendsinglepushnotification(userId, contact, arrMessage, subject, actionType) {
    return Common.prototype.sendsinglepushnotification(userId, contact, arrMessage, subject, actionType);
  }

  /**
   * Send push notification
   * @param  {object} custId   
   * @param  {object} message   
   * @return {object} Promise
   */
  sendrequestcometchat(action, udata) {
    return Common.prototype.sendrequestcometchat(action, udata);
  }
  /**
   * Calculate Age
   * @param  {object} date   
   * @return {object} Promise
   */
  calculateAge(birthdate) {
    return Common.prototype.calculateAge(birthdate);
  }
  /**
   * Tra data
   * @param  {object} date   
   * @return {object} Promise
   */
  getTranslatedData(data) {
    //return Common.prototype.getTranslatedData(data);
    return data;
  }

  sendEmail(attributes) {
    return Common.prototype.sendEmail(attributes);
  }

  encrypt(cipher) {
    return Common.prototype.encrypt(cipher);
  }

  decrypt(cipher) {
    return Common.prototype.decrypt(cipher);
  }

  async sendSocketRequest(req) {
      for(let socketMapObj of socketMap){
        // console.log('Socket Emmit');    
        socketMapObj.emit(req.headers['x-user-id'] + req.headers['merchantid'],req.body);
      }    
  }

  async addPeopleToEncharge(peopleData) {
    
    let enviromentTags = process.env.NODE_ENV;
    if(peopleData.user?.Language == 1) {
      peopleData.user.Language = 'English';
    }
    if(peopleData.user?.Language == 2) {
      peopleData.user.Language = 'Spanish';
    }
    if(peopleData.user?.Language == 3) {
      peopleData.user.Language = 'French';
    }
    if(peopleData.user && peopleData.user.tags) {
      peopleData.user.tags = peopleData.user.tags + ", "+enviromentTags;
    } else {
      if(peopleData.user) {
        peopleData.user.tags = enviromentTags;
      } else {
        peopleData.users = {};
        peopleData.user.tags = enviromentTags;
      }
    }
    // console.log('xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx')
    // console.log(peopleData);
    // console.log('xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx')
    let data = JSON.stringify(peopleData);
    let config = {
      method: 'post',
      maxBodyLength: Infinity,
      url: 'https://ingest.encharge.io/v1',
      headers: { 
        'content-type': 'application/json', 
        'X-Encharge-Token': 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhY2NvdW50SWQiOjEyNzI5LCJuYW1lIjoiYmFzZSJ9.32qvMGipM1GrcjgD0JLWDNY42pFquy6rztyp2vDkOzs'
      },
      data : data
    };

    await axios.request(config)
    .then((response) => {
      // console.log('xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx')
      // console.log(JSON.stringify(response.data));
      // console.log('xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx')
    })
    .catch((error) => {
      console.log(error);
    });

  }

  

  /** Auto re run queue if any request is present */
  async checkFurtherPendingJobs(data, agentId, moduleName, req) {
    let progressQueueCount = await this.checkRuningQueueCount(data, moduleName);
    if (progressQueueCount.length) {
      this.runQueue(data, agentId, moduleName, req);
    }
  }

  /** upload tmp files */
  /** upload tmp files */
  tempfileUploadS3(file = [], bucket, bucketURL, acl = null, merchantId, request, userId) {
    return new Promise((resolve, reject) => {
      file = [file.csv];
      if (file.length > 0) {
        const imgArr = [];
        file.forEach((element) => {
          const timeStampInMs = new Date().getTime();
          const filename = "temp/" + timeStampInMs + '_' + element.name;
          fs.readFile(element.path, async (err, data) => {
            if (err) {
              reject(err);
            }
            const params = {
              Bucket: bucket.Bucket, // pass your bucket name
              Key: filename,
              Body: data,
            };
            if (acl != null) {
              params['ACL'] = 'public-read';
            }
            s3.putObject(params, async function (s3Err, data) {
              if (s3Err) {
                reject(s3Err);
              }
              const fileObj = {
                'key': element.fieldname,
                'filename': filename,
                'filepath': bucketURL + filename,
              }

              imgArr.push(fileObj);

              //create record in upload table
              {

                AWS.config.update({
                  accessKeyId: process.env.S3AWS_ACCESS_KEY,
                  secretAccessKey: process.env.S3AWS_SECRET_ACCESS_KEY,
                  region: process.env.S3REGION,
                });

                const s3 = new AWS.S3();
                const signedUrlExpireSeconds = 60 * 2880;

                const params = {
                  Bucket: process.env.S3BUCKET + '/' + process.env.S3CONTACTCSV,
                  Key: filename,
                  Expires: signedUrlExpireSeconds,
                }

                let s3url = await s3.getSignedUrl('getObject', params);
console.log({
  "name": filename,
  "status": "pending",
  "merchantId": merchantId,
  "file_link": s3url,
  "tag": request.tag,
  "action": request.status,
  "confirm": request.Confirm,
  "duplicate_email": request.data,
  "selected_column": request.selectedItems,
  "module_name": request.module_name,
  "merchant_user_id": userId
},'xxxxxxxxxxxxxnnnnnnnnnnssssssssssaaaaaaaaaaooooooooooooooooo')
                await MerchantUploadFile.create({
                  "name": filename,
                  "status": "pending",
                  "merchantId": merchantId,
                  "file_link": s3url,
                  "tag": request.tag,
                  "action": request.status,
                  "confirm": request.Confirm,
                  "duplicate_email": request.data,
                  "selected_column": request.selectedItems,
                  "module_name": request.module_name,
                  "merchant_user_id": userId
                })
              }
              if (imgArr.length == file.length) {
                resolve(imgArr);
              }
            });
          });
        });
      } else {
        resolve([]);
      }
    });
  }


  /** queue maker function */  
  async runQueue(merchantId, agentId, moduleName,req,res,action,lang = 'en', itemUploadStatus) {

    try {
      const merchantDetail = await MerchantDetails.findOne({
        where: { "merchantId": merchantId}
      })

      const countryData = await Country.findOne({
        where: { "id": merchantDetail?.country_id}
      })

      const countryName = countryData?.name

      const merRecord = await MerchantUploadFile.findOne({
        where: { "merchantId": merchantId, "status": "pending", "module_name": moduleName }
      })
      const validAdd = await this.getMerchantPlanLimitaions(req.headers.merchantid, 'contacts');
      if (merRecord != null) {
        if (merRecord.module_name != 'downloadContact' && validAdd) {
          try {
            let object = {
              "fromMerchantId": merRecord.merchantId,
              "toMerchantId":  merRecord.merchantId,
              "moduleId": merRecord?.id,
              "module": merRecord?.module_name == "contact" ? "csv_upload" :merRecord.module_name =='item_module'?"item_csv_upload": "lead_csv_upload",
              "description": "Your file is being uploaded",
              "read_by": req.headers['x-user-id']
            }
            await this.createNotification(object, req);
          } catch (Error){
            console.log(Error)
          }
        } else {
          try {
            let object = {
              "fromMerchantId": merRecord.merchantId,
              "toMerchantId":  merRecord.merchantId,
              "moduleId": merRecord?.id,
              "module":'contact',
              "description": "Your file downloading is Inprogress",
              "read_by": req.headers['x-user-id']
            }
            await this.createNotification(object, req);
          } catch (Error){
            console.log(Error)
          }
        }
        await MerchantUploadFile.update({ status: 'inprogress' },
          { where: { id: merRecord.id } })

          if (moduleName == 'downloadContact') {
            const myFirstQueue = new Bull('download-items-queue', process.env.ENV_REDIS_URL, {
              limiter: {
                max: 7,
                duration: 10000,
                bounceBack: true
              },
              concurrency: 1, // Set concurrency to 1 for sequential processing
            });   
            
            await myFirstQueue.empty();
            myFirstQueue.add('downloadContact', { 
              data: 'some data', 
              action: action, 
              merRecordres: merRecord, 
              merchantId: merchantId, 
              userId: merRecord?.merchant_user_id, 
              agentId: agentId, 
              moduleName: moduleName, 
              countryName: countryName, 
              validAdd: validAdd, 
              merchantId: merRecord?.merchantId,
              lang: lang
            });
            myFirstQueue.process('downloadContact', async (job) => {
              console.log('download successful');
              const merRecordData = job?.data?.merRecordres;
              const languages = job?.data?.lang;
              try {
                sequelizeCon.query(`
                SELECT 
                  merchant_customers.id, 
                  merchant_customers.firstname, 
                  merchant_customers.lastname, 
                  merchant_customers.gender, 
                  merchant_customers.birth_date, 
                  GROUP_CONCAT(
                    DISTINCT merchant_customer_emails.id, "|",
                    IF(merchant_customer_emails.email IS NOT NULL, merchant_customer_emails.email, '')
                    SEPARATOR ';;'
                  ) AS CustomerEmail,
                  GROUP_CONCAT(
                    DISTINCT merchant_customer_contacts.id, "|",
                    IF(merchant_customer_contacts.mobile_number IS NOT NULL, merchant_customer_contacts.mobile_number, ''),
                    "|",
                    IF(merchant_customer_contacts.name IS NOT NULL, merchant_customer_contacts.name, ''),
                    "|",
                    IF(countries.name IS NOT NULL, countries.name, '')
                    SEPARATOR ';;'
                  ) AS CustomerContact,
                  GROUP_CONCAT(
                    DISTINCT merchant_customer_main_addresses.id, "|",
                    IF(merchant_customer_main_addresses.title IS NOT NULL, merchant_customer_main_addresses.title, ''),
                    "|",
                    IF(merchant_customer_main_addresses.house_number IS NOT NULL, merchant_customer_main_addresses.house_number, ''),
                    "|",
                    IF(merchant_customer_main_addresses.street_name IS NOT NULL, merchant_customer_main_addresses.street_name, ''),
                    "|",
                    IF(merchant_customer_main_addresses.postal_code IS NOT NULL, merchant_customer_main_addresses.postal_code, ''),
                    "|", 
                    IF(merchant_customer_main_addresses.interior_number IS NOT NULL, merchant_customer_main_addresses.interior_number, ''),
                    "|", 
                    IF(merchant_customer_main_addresses.city IS NOT NULL, merchant_customer_main_addresses.city, ''),
                    "|",
                    IF(merchant_customer_main_addresses.state IS NOT NULL, merchant_customer_main_addresses.state, ''),
                    "|",
                    IF(merchant_customer_main_addresses.country IS NOT NULL, merchant_customer_main_addresses.country, ''),
                    "|"
                    SEPARATOR ';;'
                  ) AS CustomerAddress,
                  GROUP_CONCAT(
                    DISTINCT merchant_customer_tags.id, "|", 
                    merchant_customer_tags.name
                    SEPARATOR ';;'
                  ) AS MerchantCustomer,
                  GROUP_CONCAT(
                    DISTINCT merchant_customer_social_links.id, "|", 
                    merchant_customer_social_links.url
                    SEPARATOR ';;'
                  ) AS SocialLinks,
                  merchant_organizations.name AS OrganizationName,
                  form_contacts.name AS SourceOfContact,
                  prices.name AS PriceList,
                  CONCAT(merchant_users.fname, ' ', lname) AS 'Member',
                  languages.name AS 'Language'
                FROM 
                  merchant_customers 
                  LEFT JOIN merchant_customer_tags ON merchant_customer_tags.customer_id = merchant_customers.id 
                  LEFT JOIN merchant_customer_emails ON merchant_customers.id = merchant_customer_emails.customer_id 
                  LEFT JOIN merchant_customer_contacts ON merchant_customers.id = merchant_customer_contacts.customer_id 
                  LEFT JOIN countries ON countries.id = merchant_customer_contacts.countryId 
                  LEFT JOIN merchant_customer_main_addresses ON merchant_customer_main_addresses.customer_id = merchant_customers.id 
                  LEFT JOIN merchant_customer_social_links ON merchant_customer_social_links.customer_id = merchant_customers.id 
                  LEFT JOIN merchant_customers_relations ON merchant_customers_relations.customer_id = merchant_customers.id 
                  LEFT JOIN merchant_organization_members ON merchant_organization_members.merchant_customer_id = merchant_customers.id 
                  LEFT JOIN merchant_organizations ON merchant_organization_members.organization_id = merchant_organizations.id 
                  LEFT JOIN form_contacts ON form_contacts.id = merchant_customers.form_contact_id
                  LEFT JOIN prices ON prices.id = merchant_customers.price_id
                  LEFT JOIN merchant_users ON merchant_users.id = merchant_customers.agent
                  LEFT JOIN languages ON languages.id = merchant_customers.language_id
                WHERE 
                  merchant_customers_relations.merchant_id = ${job?.data?.merchantId}
                GROUP BY 
                  merchant_customers.id 
                ORDER BY 
                  merchant_customers.id 
                ;
              ;
              `, { type: Sequelize.QueryTypes.SELECT })
                .then(async results => {
                  let maxEmailsCount = 0;
                  let maxContactCount = 0;
                  let maxAddressCount = 0;
                  let maxSocialCount = 0;
          
                  results.forEach((items)=>{
                    items['EmailData'] = items.CustomerEmail != null ? items.CustomerEmail.includes(';;') ? items.CustomerEmail.split(';;').map(entry => entry.split('|')[1]): [items.CustomerEmail.split('|')[1]] : [],
                    items['contactData'] =  items.CustomerContact != null ? items.CustomerContact.split(';;').map(contact => {
                      const [_, mobileNumber, name, country] = contact.split('|').map(part => part.trim());
                      return  { country: { name }, name, mobile_number: mobileNumber }
                    }) :  [{ country: { name: '' }, name: '', mobile_number: '' }]
                    items['addressData'] =  items.CustomerAddress != null ? items.CustomerAddress.split(';;').map(address => {
                      // const [_, mobileNumber, name, country] = address.split('|').map(part => part.trim());
                      const [_, title, streetNumber,streetName,postalCode,interiorNumber,city,state,country] = address.split('|').map(part => part.trim());
                      return  { title: title, streetNumber:streetNumber,interiorNumber: interiorNumber, streetName: streetName,city: city,state: state,country: country ,postalCode: postalCode}
                    }) :   [{ title: '', streetNumber:'',interiorNumber: '', streetName: '',city: '',state: '',country: '',postalCode:''}]
                    items['socialLinks'] = items.SocialLinks != null ? items.SocialLinks.includes(';;') ? items.SocialLinks.split(';;').map(entry => entry.split('|')[1]): [items.SocialLinks.split('|')[1]] : []
                  })
                    for (let i = 0; i < results.length; i++) {
                    const itemsEmailCount = results[i].EmailData && results[i]?.EmailData?.length;
                    const itemsContactCount = results[i].contactData && results[i]?.contactData?.length;
                    const itemsAddressCount = results[i].addressData && results[i]?.addressData?.length;
                    const itemsSociallinkCount = results[i].socialLinks && results[i]?.socialLinks?.length;
                    
          
                      if (itemsEmailCount > maxEmailsCount) {
                        maxEmailsCount = itemsEmailCount;
                      }
                      if (itemsContactCount > maxContactCount) {
                        maxContactCount = itemsContactCount;
                      }
                      if (itemsAddressCount > maxAddressCount) {
                        maxAddressCount = itemsAddressCount;
                      }
          
                      if (itemsSociallinkCount > maxSocialCount) {
                        maxSocialCount = itemsSociallinkCount;
                      }
                  }
          
                    for (let dataObj of results) {
                    for (let a = 0 ; a < maxEmailsCount ; a++) {
                      if(dataObj.EmailData.length < maxEmailsCount) {
                        dataObj.EmailData ? dataObj.EmailData.push(null) : []
                      }
                    }
                    for (let a = 0 ; a < 5 ; a++) {
                      if(dataObj.contactData.length < maxContactCount) {
                        dataObj.contactData ? dataObj.contactData.push({ country: { name: '' }, name: '', mobile_number: '' }) : ''
                      }
                    }
                    for (let a = 0 ; a < maxAddressCount ; a++) {
                      if(dataObj.addressData.length < maxAddressCount) {
                        dataObj.addressData ? dataObj.addressData.push({ title: '', streetNumber:'',interiorNumber: '', streetName: '',city: '',state: '',country: '',postalCode:''}) : ''
                      }
                    }
                    for (let a = 0 ; a < 7 ; a++) {
                      if(dataObj.socialLinks.length < 7) {
                        dataObj.socialLinks ? dataObj.socialLinks.push(null) : []
                      }
                    }
                  }
                  const emailHeaders = Array.from({ length: maxEmailsCount - 1}, (_, index) => `Email ${index + 1}`);
                  const contactHeader =  Array.from({ length: maxContactCount - 1 }, (_, index) => `Phone Country Code ${index + 1} , Phone Name ${index + 1} , Phone Number ${index + 1}` );
                  const addressHeader =  Array.from({ length: maxAddressCount - 1}, (_, index) => `Address Name ${index + 1} , Street Number  ${index + 1} , Interior Number ${index + 1} , Street Name ${index + 1},City ${index + 1}, State ${index + 1},Country ${index + 1},Postal Code ${index + 1} ` );
          
                    const formattedData =  results?.map((items) => 
       
                  [
                    items.firstname,
                    items.lastname == "" || items.lastname == "-clone" ? '':items.lastname,
                    items.gender,
                    items.birth_date ? items.birth_date : '',
                    items?.EmailData 
                    .map((emailsObj) => emailsObj ? emailsObj : '')
                    .join(','),
                    items?.contactData 
                    .map((contactObj) =>`${contactObj.country.name || ''} , ${contactObj.name || ''} , ${contactObj.mobile_number || ''} `)
                    .join(','),
                    items?.addressData 
                    .map((addressesObj) =>`${addressesObj.title || ''} , ${addressesObj.house_number || ''} , ${addressesObj.interior_number || ''}, ${addressesObj.street_name || ''}, ${addressesObj.city || ''}, ${addressesObj.state || ''}, ${addressesObj.country || ''}, ${addressesObj.postal_code || ''} `)
                    .join(','),
                    items?.socialLinks 
                    .map((socialLinksObj) => socialLinksObj ? socialLinksObj : '')
                    .join(','),
                    items.OrganizationName!=null ? items.OrganizationName : '',
                    items.SourceOfContact!=null ? items.SourceOfContact : '',
                    items.PriceList !=null ? items.PriceList : '',
                    ],
                  ) 
                    const csvHeader = [
                      'First Name',
                      'Last Name',
                      'Gender',
                      'Birth Date (dd/mm/yyyy)',
                      'Email',
                      ...emailHeaders,
                      'Phone Country Code',
                      'Phone Name',
                      'Phone Number',
                      ...contactHeader,
                      'Address Name',
                      'Street Number',
                      'Interior Number',
                      'Street Name',
                      'City',
                      'State',
                      'Country',
                      'Postal Code',
                      ...addressHeader,
                      'Instagram Link',
                      'FaceBook Link',
                      'Youtube Link',
                      'Linkedin Link',
                      'Website Link',
                      'Tiktok Link',
                      'Behance Link',
                      'Organization',
                      'Source of Contact',
                      'Price List',
                      ];
                      try {
                        await this.tempfileDownloadS3(csvHeader,formattedData,job?.data?.merchantId,merRecordData?.module_name,job?.data?.userId,req,languages);
                        await MerchantUploadFile.update({ status: 'complete' },
                        { where: { id: merRecordData?.id } });
                      } catch(err) {
                        console.log(err)
                      }
  
                })
                .catch(error => {
                  console.error(error, '<<error is here');
                });
                
              } catch(error) {
                console.log(error,'<<<<<<<<<<<error is here')
              }
            });
  
            myFirstQueue.on("failed", (job, result) => {
              job.remove();
              console.log(`Job failed with result: ${result}`);
            });
        
            myFirstQueue.on("completed", async (job, result) => {
              await MerchantUploadFile.destroy({ where: { id: merRecord?.id } });
              job.finished();
              job.remove();
              const { waiting, active, completed, failed, delayed } = await myFirstQueue.getJobCounts();
        
              if (waiting === 0 && active === 0 && completed === 0 && failed === 0 && delayed === 0) {
                this.checkFurtherPendingJobs(job?.data?.merchantId, job?.data?.agentId, job?.data?.merRecordres.module_name, req);
              }
            });
          } else {
            const mySecondQueue = new Bull('upload-items-queue', process.env.ENV_REDIS_URL, {
              limiter: {
                max: 7,
                duration: 10000,
                bounceBack: true
              },
              concurrency: 1, // Set concurrency to 1 for sequential processing
            });   
            
            mySecondQueue.add('upload', { 
              data: 'some data', 
              action: action, 
              merRecordres: merRecord, 
              merchantId: merchantId, 
              userId: merRecord?.merchant_user_id, 
              agentId: agentId, 
              moduleName: moduleName, 
              countryName: countryName, 
              validAdd: validAdd, 
              merchantId: merRecord?.merchantId,
              lang: lang
            });
            mySecondQueue.process('upload', async (job) => {
              const merRecordData = job?.data?.merRecordres;
              const agentIds = job?.data?.agentId;
              const languages = job?.data?.lang;
              await this.parseCsvFile(merRecordData?.name, merRecordData?.selected_column,job?.data?.moduleName,job?.data?.countryName)
              .then(async (res)=>{
                if(res){
                  console.log(res,'fffffffff');
                  
                  if (job?.data?.validAdd) {
                    const customError = new Error('ValidationError');
                    customError.name = 'ValidationError';
                    customError.errors = [{
                      'field': 'coupon',
                      'path': 'coupon',
                      'message': MessageModule.required('CONTACTLIMITEXCEEED', 'COMMON', '', ''),
                    }];
                    // ResponseModule.respError(req, res, customError);
                  } else if(!job?.data?.validAdd) {
                    const limit = job?.data?.validAdd?.limit;
                    let csvData ;
                    if (limit) {
                      csvData  = res.slice(0,limit);
                    } else {
                      csvData = res;
                    }
                    console.log(csvData,'csvDatacsvDatacsvData');
                    
                    if (csvData != undefined) {
                      let parsedData = await this.convertParseFile(csvData, job.data.merchantId, merRecordData.tag, agentIds, merRecordData,job.data.action);
                 
                      if(job?.data?.moduleName =='item_module'){
                        var itemscsvData = await this.parseCsvFile(merRecordData?.name,merRecordData?.selected_column,job?.data?.moduleName,job?.data?.countryName);
                      }
                      try{
                        // let object = {
                        //   "fromMerchantId": merRecordData.merchantId,
                        //   "toMerchantId":  merRecordData.merchantId,
                        //   "moduleId": merRecordData?.id,
                        //   "module": parsedData?.module_name == "contact" ? "csv_upload" :merRecordData.module_name =='item_module'?"item_csv_upload": "lead_csv_upload",
                        //   "description": "Your file uploading is Inprogress",
                        // }
                        if(job?.data?.moduleName =='item_module'){
                          console.log(merchantId,'merchantIdmerchantIdmerchantIdmerchantId475874')
                          await this.itemsCreationProcess(req,res,itemscsvData,job.data.merchantId,itemUploadStatus);
                          await MerchantUploadFile.destroy(
                          { where: { id: merRecordData?.id} })
                        //call email function
                        // await this.createNotification(object, req);
                        // await this.sendQueueEmail(agentIds, job.data.merchantId, merRecordData?.id, merRecordData.module_name, req,'','',languages);
                        // App.emitCustomEvent(`get-latest-items-${job.data.merchantId}`,{ refresh:true })
          
            
                        } else {
                          await this.contactCreationProcess(parsedData,  merRecordData.merchantId, merRecordData.merchant_user_id,job.data.action);
                        //call email function
                          await this.sendQueueEmail(agentIds,  merRecordData.merchantId, merRecordData?.id, merRecordData.module_name, req,'','',languages);
                        }
                        // await MerchantUploadFile.update({ status: 'complete' },
                        // { where: { id: merRecordData.id } });
                      } catch (error) {
                        console.error(`Job ID: ${parsedData.id} failed with error: ${error}`);
                      }
                  } else {
                    console.log("csv data undefined for", merRecordData?.id);
                  }
                  }
                }
                else{
                  console.log('object');
                }
              })
              .catch((err)=>{
                console.log(err);
              })
            });
  
            mySecondQueue.on("failed", (job, result) => {
              job.remove();
              console.log(`Job failed with result: ${result}`);
            });
        
            mySecondQueue.on("completed", async (job, result) => {
              await MerchantUploadFile.destroy({ where: { id: merRecord?.id } });
              job.finished();
              job.remove();
              const { waiting, active, completed, failed, delayed } = await mySecondQueue.getJobCounts();
        
              if (waiting === 0 && active === 0 && completed === 0 && failed === 0 && delayed === 0) {
                this.checkFurtherPendingJobs(job?.data?.merchantId, job?.data?.agentId, job?.data?.merRecordres.module_name, req);
              }
            });
          }

      }
    } catch (err) {
      console.log("run queue error ssssssssss", err);
    }
  }

       

    /** Create contact function */
    async contactCreationProcess(req, merchantId, userId,action) {
        try {
          let newSequence, leadMaxNumber;
          let count = 0;
          MerchantCustomer.hasMany(MerchantCustomerRelation);

          if (req.created_record_request) {
            if(action != 'update_replace'){
              await MerchantCustomer.bulkCreate(req.created_record_request, {
                include: [
                  MerchantCustomerEmails,
                  CustomerCustomFieldDatas,
                  MerchantCustomerRelation,
                  MerchantCustomerMainAddress,
                  MerchantCustomerSocialLinks,
                  MerchantCustomerSocialInfos,
                  MerchantCustomerContacts,
                  MerchantCustomerTags,
                ]
              }).then(async (response) => {
  
                if (req.module_name == "lead") {
                  let leadsRecord = response.map(async (el, i) => {
                    return await MerchantCustomerLead.count({
                      where: {
                        "merchant_customer_id": el.id
                      }
                    }).then(async (data) => {
                      if (data == 0) {
                        let result = await MerchantCustomerLead.count({
                          where: {
                            "merchant_id": merchantId,
                            "merchant_user_id": userId
                          }
                        })
                        count++;
                        newSequence = result + count;
                        // lead object with seq no
                        return ({ "merchant_customer_id": el.id, "merchant_user_id": userId, "merchant_id": merchantId, "sequence_number": newSequence })
                      }
                    });
                  })
  
                  Promise.all(leadsRecord).then((values) => {
                    //lead creation
                    MerchantCustomerLead.bulkCreate(values)
                      .catch((error) => {
                        console.log('Error during lead record creation: ' + error);
                      });
                  });
  
                } else {
                  return true;
                }
  
              })
                .catch((error) => {
                  console.log("error", error);
                })
            }
    
          }

          if (req.updated_record_request.length > 0 && action == 'update_replace') {
            req.updated_record_request.forEach(async (element) => {
              await MerchantCustomer.update(element, {
                where: { id: element.merchantCustomerId },
              })

         if (action == 'update_replace') {
            await MerchantCustomerEmails.destroy({ where: { customer_id: element.merchantCustomerId } });
              await MerchantCustomerSocialLinks.destroy({ where: { customer_id: element.merchantCustomerId } });

              await MerchantCustomerSocialInfos.destroy({ where: { customer_id: element.merchantCustomerId } });
              await MerchantCustomerContacts.destroy({ where: { customer_id: element.merchantCustomerId } });
              await MerchantCustomerMainAddress.destroy({ where: { customer_id: element.merchantCustomerId } });
              await CustomerCustomFieldDatas.destroy({ where: { customer_id: element.merchantCustomerId } });
              await MerchantCustomerTags.destroy({ where: { customer_id: element.merchantCustomerId } });
          }
              if (action == 'update') {
                  await MerchantCustomerEmails.destroy({ where: { customer_id: element.merchantCustomerId } });
              }

              //emails
              if (element.merchant_customer_emails.length > 0) {
                await MerchantCustomerEmails.bulkCreate(element.merchant_customer_emails);
              }
              // social links
              if (element.merchant_customer_social_links.length > 0) {
                await MerchantCustomerSocialLinks.bulkCreate(element.merchant_customer_social_links);
              }

              //customer contacts
              if (element.merchant_customer_main_addresses.length > 0) {
                await MerchantCustomerContacts.bulkCreate(element.merchant_customer_contacts);
              }

              // //social info
              // if (element.merchant_customer_social_infos.length > 0) {
              //   await MerchantCustomerSocialInfos.bulkCreate(element.merchant_customer_social_infos);
              // }

              //customer custom datas
              if (element.customer_custom_fields_datas != undefined && element.customer_custom_fields_datas.length > 0) {
                await CustomerCustomFieldDatas.bulkCreate(element.customer_custom_fields_datas);
              }

              //customer address
              if (element.merchant_customer_main_addresses.length > 0) {
                await MerchantCustomerMainAddress.bulkCreate(element.merchant_customer_main_addresses);
              }

              //customer tags
              if (element.merchant_customer_main_addresses.length > 0) {
                await MerchantCustomerTags.bulkCreate(element.merchant_customer_tags);
              }
            })
          }
        } catch (err) {
          console.log(err);
        }
  

    }

    rgbToHex(rgb) {
      const match = rgb.match(/\d+/g);
      if (!match || match.length !== 3) return rgb; // Return original if not valid RGB
    
      let r = parseInt(match[0]).toString(16).padStart(2, '0');
      let g = parseInt(match[1]).toString(16).padStart(2, '0');
      let b = parseInt(match[2]).toString(16).padStart(2, '0');
    
      return `#${r}${g}${b}`.toUpperCase();
    }

    /** itemsCreationProcess function*/
    async itemsCreationProcess(req, res, userId,merchantId,itemUploadStatus) {
      
      // const { v4: uuidv4 } = require('uuid');
      try {          
        let newItemsData=[]
        let itemData =[]
        let item_prices_taxss; // Declare item_prices_taxss variable before using it
        if (userId.length) {
          for (const newItems of userId) {
            let completeObjArray = [];
                if (newItems.taxe_name !== undefined && newItems.taxe_name.trim() !== '') {
              const taxNames = newItems.taxe_name.split(',').map((name) => name.trim());
              const taxIds = [];
              for (const taxName of taxNames) {
                let taxId = await CustomValues.findOne({ where: { name: taxName } });
                if(!taxId) {
                  if(taxName !== 'undefined'){
                    taxId = await CustomValues.create({ name:taxName,merchant_id:merchantId,module_name:"items",dropdown_name:"taxes"});
                  }
                }
                if (taxId) {
                  taxIds.push(taxId);
                }
              }
                item_prices_taxss = taxIds.map((taxId, index) => ({
                taxe_value: newItems.taxe_value.split(',')[index].trim(),
                customValueId: taxId.id,
              }));    
            }
            if (newItems.unit !== undefined && newItems.unit !== '' && newItems.unit !== 'null') {
                let unitName = await CustomValues.findOne({ where: { name: newItems.unit ,merchant_id:merchantId} });
                  if(!unitName){
                    await CustomValues.create({ name:newItems.unit,merchant_id:merchantId,module_name:"items",dropdown_name:"unit"});
                  }  
            }
            let  additonFieldTypeId
            let additionFieldCustomId
            let additonFieldValue;
            let dateObject;

            for (const [key, value] of Object.entries(newItems)) {
              if (key.startsWith("additional_value_")) {
                try {
                  let custValues = [];
                  // let selectedStr = key.replace("additional_value_", "");
                  let customerCus = await itemsCustomFields.findOne({
                    where: { "name":  key.replace("additional_value_", "")},
                    raw: true, attributes: ['id', 'name', 'field_type_id']
                  });
            
            
                  if (customerCus) {
                    let custFieldVal = await CustomField.findOne({ where: { id: customerCus.field_type_id }, raw: true });
                    let customerCustomFieldVal = await ItemsCustomFieldValues.findAll({ where: { "customerCustomFieldId": customerCus.id }, raw: true });
                    let filValues = await customerCustomFieldVal.map(el => custValues.push(el.value?.toLowerCase()));
                    additonFieldTypeId = customerCus.field_type_id;
                    if (custFieldVal.name == "Dropdown" || custFieldVal.name == "Checkbox" || custFieldVal.name == "Radio") {
                      additonFieldValue = custValues.includes(value?.toLowerCase()) ? value : null;
                    } 
                    else if (custFieldVal.name == "Color") {
                      let processedValue = value.startsWith("rgb") ? rgbToHex(value) : value;
                      additonFieldValue = custValues.includes(value?.toLowerCase()) ? processedValue : null;
                    }
                    else if (custFieldVal.name == "Date") {
                      let dateParts;
                      if (value) {
                          console.log(value, 'valuexxxxxxxxxxxx');
                          dateParts = value.split(/[./-\s]/); // Split on space too
                          console.log(dateParts, 'datePartsooooooooooooooooooo');
                      } else {
                          console.log('value not split');
                      }
                  
                  
                      if (dateParts && dateParts.length >= 3) {
                          let year, month, day, hours = 0, minutes = 0, seconds = 0;
                  
                          if (dateParts[0].length !== 4) { // MM/DD/YYYY format
                              year = +dateParts[2];
                              month = +dateParts[0] - 1;
                              day = +dateParts[1];
                          } else { // YYYY/MM/DD format
                              year = +dateParts[0];
                              month = +dateParts[1] - 1;
                              day = +dateParts[2];
                          }
                  
                          // Extract time if available
                          if (dateParts.length >= 6) {
                              hours = +dateParts[3] || 0;
                              minutes = +dateParts[4] || 0;
                              seconds = +dateParts[5] || 0;
                          }
                  
                          dateObject = new Date(Date.UTC(year, month, day, hours, minutes, seconds));
                      } else {
                          console.log(value, 'valuevalueaaaaaaaaaaaaaaaaa');
                          dateObject = new Date(value);
                      }
                  
                      additonFieldValue = dateObject.toISOString(); // Convert to ISO format
                  } else {
                      additonFieldValue = value;
                  }
                  
                  
            
                    additionFieldCustomId = customerCus.id;
                  }
                  if (additonFieldValue !== null && additonFieldValue !== undefined && additonFieldValue !== '') {
                    completeObjArray.push({ 
                      field_type_id: additonFieldTypeId, 
                      customerCustomFieldId: additionFieldCustomId, 
                      value: additonFieldValue 
                    });
                  }
                  itemData.items_custom_field_datas = completeObjArray;
                } catch (error) {
                  console.error("Error processing custom field:", error);
                  // Handle the error appropriately, e.g., log it or throw it again if needed
                }
              } else {
                itemData.items_custom_field_datas = [];
              }
            }
            console.log(newItems,'newItemsnewItemsnewItemsnewItemsnewItemsnewItemsnewItems');
            
            newItemsData.push({
              name: newItems.name,
              id:newItems?.id,
              currency:newItems?.currency,
              item_coming_from:newItems?.item_coming_from,
              video_url: newItems.video_url,
              website_url: newItems.website_url,
              code: newItems.code?newItems.code=='null'?'':newItems.code:'',
              unit_quantity: newItems?.unit_quantity,
              track_inventory:newItems?.track_inventory,
              unit: newItems.unit,
              description: newItems.description,
              description_es: newItems.description_es,
              description_fr: newItems.description_fr,
              status: 1,
              isdeactivated: newItems.isdeactivated,
              categoryName: newItems.category,
              subcategoryName: newItems.subcategory,
              item_images:newItems.item_images?newItems.item_images.split(', ').map(image => ({ image })):[],
              taxe_value: newItems.taxe_value,
              comments:newItems.comments?newItems.comments?.split(', ').map((comment) => ({ title: comment })):[],
              items_custom_field_datas: completeObjArray,
              item_prices: [{
                discount: newItems.discount,
                price: JSON.stringify({
                  pricesA: newItems.pricea,
                  pricesB: newItems.priceb,
                  pricesC: newItems.pricec,
                  pricesD: newItems.priced
                }),
                fix_cost_per_unit: newItems?.fix_cost_per_unit || 0,
                sales_commission: newItems.sales_commission,
                min_price: newItems.min_price
              }],
              item_prices_taxs: item_prices_taxss,
              file:"uploaded"
            })    
       
         

          
          // newItemsData = newItemsData.map(item => 
          //   item?.name !== undefined 
          //     ? { ...item, items_custom_field_datas: completeObjArray } 
          //     : item
          // );
          
        
          }
          
        }
        
            let itemPayload = []
            console.log(newItemsData,'newItemsDataxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx111111wwwwwwwww')


        for (const item of newItemsData) {
          console.log(item?.items_custom_field_datas,'items_custom_field_datasitems_custom_field_datasxxxxxxxx')
          try {
            

            if (item.categoryName) {
              let existingCategory = await Category.findOne({
                where: { name: item.categoryName, merchantId: merchantId }
              });
              if (!existingCategory) {
                existingCategory = await Category.create({
                  name: item.categoryName,
                  merchantId: merchantId
                });
              }
        
              if (item.subcategoryName) {
                let subcategoryResult = await SubCategory.findOne({ where: { name: item.subcategoryName ,category_id:existingCategory.id} });
                if (!subcategoryResult) {
                  subcategoryResult = await SubCategory.create({
                    name: item.subcategoryName,
                    categoryId: existingCategory.id
                  });
                }
                item.subCategoryId=subcategoryResult.id
        
              }
            item.merchantId=merchantId;
            item.categoryId = existingCategory.id
            itemPayload.push(item)
            }
          } catch (error) {
            console.error("Error processing data:", error);
          }
        }
        const newItemPayload = [];
        
        for (const item of itemPayload) {
          if (item?.currency) {
            const currencyInstance = await Currency.findOne({
              where: { currency_code: item.currency },
            });
        
            if (currencyInstance) {
              item.currency_id = currencyInstance.id;
        
              if (item.item_prices) {
                for (const price of item.item_prices) {
                  price.currency_id = currencyInstance.id;
                }
              }
            }
          }
          console.log(itemUploadStatus,'itemUploadStatusitemUploadStatusitemUploadStatus')
          
          if(itemUploadStatus =='item_update'){

            if (item?.id) {
              // Check if the item with the given ID already exists
              const existingItem = await Item.findOne({
                where: { id: item.id, merchantId: merchantId }
              });
          
              if (existingItem) {
                // If the item exists, skip adding it to the new payload
                continue;
              }
            }
            else if(!item?.id){
              const existingItem = await Item.findOne({
                where: { name: item.name, merchantId: merchantId }
              });
          
              if (existingItem) {
                // If the item exists, skip adding it to the new payload
                continue;
              }
            }

          }


// Start a transaction

if (itemUploadStatus === 'item_update_replace') {
  if (item?.id && item.id !== '') {
    Item.hasMany(ItemComment),
    Item.hasMany(SubItem),
    Item.hasMany(ItemImage),
    Item.hasMany(ItemPrice),
    Item.hasMany(ItemPriceTax),
    Item.hasMany(itemsCustomFieldDatas),
    Item.hasMany(ItemWareHouse)
    const existingItem = await Item.findOne({
      where: { id: item.id, merchantId: merchantId },
      include: [
        { model: ItemComment },
        { model: SubItem },
        { model: ItemImage },
        { model: ItemPrice },
        { model: ItemPriceTax },
        { model: itemsCustomFieldDatas },
        { model: ItemWareHouse },
      ],
    });

    if (existingItem) {
      const { id, ...itemData } = item; 
      await Item.update(itemData, {
        where: { id: id },
      });


      if (item.comments?.length) {
        let comments_list=[]
          for(const commentData of item.comments){
            const createdComment = await Comment.create({ title: commentData.title,id: uuidv4()});
            await ItemComment?.destroy({ where: { item_id: existingItem.id } })
              comments_list.push({
                commentId: createdComment.id,
                itemId: existingItem.id,
              });
            
            
          }              
        await ItemComment.bulkCreate(comments_list, {
          returning: true,
        });
      }
      if (item?.item_prices?.length) {
        await ItemPrice.destroy({ where: { item_id: existingItem.id } });

        const updatedPrices = item.item_prices.map((price) => ({
          ...price,
          itemId: Number(existingItem.id), // Explicitly set item_id
        }));


        await ItemPrice.bulkCreate(updatedPrices);
      }
      if (item?.item_prices_taxs?.length) {
        await ItemPriceTax.destroy({ where: { item_id: existingItem.id } });

        const updatedPrices = item.item_prices_taxs.map((price) => ({
          ...price,
          itemId: Number(existingItem.id), // Explicitly set item_id
        }));


        await ItemPriceTax.bulkCreate(updatedPrices);
      }
      if (item?.items_custom_field_datas?.length) {
        await itemsCustomFieldDatas.destroy({ where: { itemId: existingItem.id } });

        const updatedPrices = item?.items_custom_field_datas.map((price) => ({
          ...price,
          itemId: Number(existingItem.id), 
        }));

        await itemsCustomFieldDatas.bulkCreate(updatedPrices);

      }

      console.log('All related data updated successfully');

      continue;
    }
  }
}


          if(itemUploadStatus =='item_create'){

            delete item?.id


          }
          
        



        
          // If the item doesn't exist in the database, add it to the new payload
          newItemPayload.push(item);
       
        }
        // The rest of your code for creating items in the database using newItemPayload
        if (itemUploadStatus !== 'item_update_replace') {
          req.body = newItemPayload;  
          req.requestType = 'return';
          Item.bulkCreate(req.body,{include:[
            Item.hasMany(ItemComment),
            Item.hasMany(SubItem),
            Item.hasMany(ItemImage),
            Item.hasMany(ItemPrice),
            Item.hasMany(ItemPriceTax),
            Item.hasMany(itemsCustomFieldDatas),
            // var IAdditionalDetails = Item.hasMany(ItemAdditionalDetails,  );
            Item.hasMany(ItemWareHouse),
          
          ]})
            .then(async (data) => {
              console.log(req.body,'req.bodyreq.bodyxxxxxxxxxx')
              let comments_list = [];
              for (const dataId of data) {
             
              await ItemUploaded.create({item_id:dataId.id,name:dataId.name,merchant_id:merchantId,item_code:dataId.code,id:uuidv4(),status:true})
                for (const comment of req?.body) {
                  for(const commentData of comment.comments){
                    const createdComment = await Comment.create({ title: commentData.title,id: uuidv4()});
                    if(dataId.name == comment.name){
                      comments_list.push({
                        commentId: createdComment.id,
                        itemId: dataId?.id,
                      });
                    }
                    
                  }              
                }
              }
            
            
              await ItemComment.bulkCreate(comments_list, {
                returning: true,
              });
            
              delete req.requestType;
    return true
    
    })
            .catch((err) => {
              console.log(err,'ssssssssssssssssss')
            });
        }
            
            } catch (err) {
              console.log(err,'aaaaaaaaaaaaaaaaaaaaaa');
            }

    }

  /** Parse data to required format */
    async convertParseFile(data, merchantId, tag, agentId, merRecord,action) {

        let finalCreateArray = [];
        let finalUpdateArray = [];
        let convertedResponse = [];
        let responseForUpdateRequest = [];
        let merchant_customer_emails = [];
        let merchant_customer_contacts = [];
        let merchant_customer_social_links = [];
        let merchant_customer_main_addresses = [];

        let addressParsedKeys = [];
        let contactParsedKeys = [];

        let countryName = "";
        let countryId = "";
        let socialLinkIcon = "";
        let socialKeyName = "";
        let socialLinkUrl = "";
        let langId = null;
        let form_contact_id = null;
        let cityName = "";
        let streetName = "";
        let stateName = "";
        let postalCode = "";
        let formatAddress = "";
        let socialInfoDate = null;
        let socialTitle = "";
        let additionFieldCustomId = "";
        let additonFieldTypeId = "";
        let additonFieldValue = "";
        let customerMaxNumber = "";
        let newCustomerNumber = "";
        let isUpdateRequest = false;
        let emailExist = "";
        let allowAdditionalFieldAddition = false;
        let additionalArray = [];
        let SendMailCampValue = +Boolean(false);
        let ContactAsLeadValue = +Boolean(false);
        let priceId = null;
        let currentAddressKey;
        let currentContactKey = null;

        let phoneNumber = null;
        let phoneName = null;

        for (let key1 in data) {
          countryName = "";
          countryId = "";
          socialLinkIcon = '';
          socialKeyName = '';
          socialLinkUrl = '';
          langId = null;
          form_contact_id = null;
          cityName = "";
          streetName = "";
          stateName = "";
          postalCode = "";
          formatAddress = "";
          socialInfoDate = null;
          socialTitle = "";
          additionFieldCustomId = null;
          additonFieldTypeId = null;
          additonFieldValue = null
          customerMaxNumber = "";
          newCustomerNumber = "";
          emailExist = "";
          priceId = null;
          SendMailCampValue = +Boolean(false);
          ContactAsLeadValue = +Boolean(false);
          currentAddressKey = null;
          currentContactKey = null;

          merchant_customer_emails = [];
          additionalArray = [];
          merchant_customer_social_links = [];
          merchant_customer_main_addresses = [];
          countryId = null;
          countryName = null;
          phoneNumber = null;
          phoneName = null;

          contactParsedKeys = [];// track key for multi contacts
          addressParsedKeys = [];// track key for multi address
          merchant_customer_contacts = [];

          try {
            customerMaxNumber = await sequelizeCon.query("SELECT COUNT(id) as customer_number FROM `merchant_customers_relations` WHERE merchant_id = " + merchantId, {
              type: QueryTypes.SELECT,
              plain: false,
              raw: false,
            });
          } catch(err) {
          console.log(err,'<<<<<<errerrerr')
          }
        

          newCustomerNumber = parseInt(customerMaxNumber[0][0].customer_number) + parseInt(key1) + 1;

          // check email already exist in db for same merchant or not
          if (data[key1]["emailExist"] != undefined && (action == "update" || action == "update_replace")) {
            console.log('Some things want to W')
            let finalArr = [];
            let emails = merRecord.duplicate_email;

            MerchantCustomer.hasMany(MerchantCustomerRelation);

            emailExist = await MerchantCustomer.findAll({
              include: [{
                model: MerchantCustomerRelation,
                where: { merchant_id: merchantId },
              }],
              attributes: ["id"]

            }).then(async (customers) => {
              let customersIds = [];

              customers.forEach(object => {
                customersIds.push(object.dataValues.id);
              });

              for await (const [key, value] of Object.entries(data[key1])){
                if (key.startsWith("multi_email") && value != undefined) {
                  return await MerchantCustomerEmails.findOne({
                    where: {
                      customer_id: customersIds,
                      email: value,
                    },
                    attributes: ["email", "customer_id"],
                    raw: true,
                    order: [['created_at', 'DESC']],
                  })
                }
              }
            })
            if (emailExist != null) {
              isUpdateRequest = true;
            } else {
              isUpdateRequest = false;
            }
          } else {
            isUpdateRequest = false;
          }

          for await (const [key, value] of Object.entries(data[key1])) {

            if (key == "first_name") {
              if (isUpdateRequest) {
                responseForUpdateRequest.push({ "firstname": value, agent: agentId })
              } else {
                convertedResponse.push({ "firstname": value, agent: agentId })
              }
            }

            if (key == "source_of_contact" && value != undefined) {
              if (value != undefined) {
                form_contact_id = await FormContacts.findOne({ where: { "name": value, "merchant_id": merchantId }, attributes: ['id'] });
                if (form_contact_id != null) {
                  if (isUpdateRequest) {
                    responseForUpdateRequest.push({ "formContactId": form_contact_id?.id })
                  } else {
                    convertedResponse.push({ "formContactId": form_contact_id?.id })
                  }
                }
              }
            } else if (key == "source_of_contact" && value == "") {
              if (isUpdateRequest) {
                responseForUpdateRequest.push({ "formContactId": form_contact_id })
              } else {
                convertedResponse.push({ "formContactId": form_contact_id })
              }
            }

            //Audience
            if (key == "audience" && value != "" && value != undefined) {
              if (isUpdateRequest) {
                responseForUpdateRequest.push({ "audience": value })
              } else {
                convertedResponse.push({ "audience": value })
              }
            }

            if (key == "price_list" && value != "" && value) {
              priceId = await Prices.findOne({
                where: Op.where(Op.fn('lower', Op.col('name')), value.toLowerCase()),
                attributes: ['id'],
                raw: true,
              });

              if (priceId != null) {
                if (isUpdateRequest) {
                  responseForUpdateRequest.push({ "price_id": priceId?.id })
                } else {
                  convertedResponse.push({ "price_id": priceId?.id })
                }
              }
            } else if (key == "price_list" && value == "") {
              if (isUpdateRequest) {
                responseForUpdateRequest.push({ "price_id": priceId })
              } else {
                convertedResponse.push({ "price_id": priceId })
              }
            }

            if (key == "prefered_language" && value != undefined) {
              langId = await Language.findOne({ where: { "name": (value).toUpperCase() }, attributes: ['id'] });

              if (langId != null) {
                if (isUpdateRequest) {
                  responseForUpdateRequest.push({ "languageId": langId?.id })
                  responseForUpdateRequest.push({ "language": value })
                } else {
                  convertedResponse.push({ "languageId": langId?.id })
                  convertedResponse.push({ "language": value })
                }
              }
            }

            if (key == "last_name" && value != undefined) {
              if (isUpdateRequest) {
                responseForUpdateRequest.push({ "lastname": value })
              } else {
                convertedResponse.push({ "lastname": value })
              }
            }

            if (key == "permission_to_send_emailing_campaign" && value != "" && value != undefined) {

              if (value.toLowerCase() == "false") {
                SendMailCampValue = +Boolean(false);
              } else {
                SendMailCampValue = +Boolean(true);
              }
            }

            if (key == "mark_contact_as_a_lead" && value != "" && value != undefined) {

              if (value.toLowerCase() == "false") {
                ContactAsLeadValue = +Boolean(false);
              } else {
                ContactAsLeadValue = +Boolean(true);
              }
            }

            if (key == "gender" && value != undefined) {
              if (isUpdateRequest) {
                responseForUpdateRequest.push({ "gender": value })
              } else {
                convertedResponse.push({ "gender": value })
              }
            }

            if (key == "birth_date" && value != undefined) {
              let dateParts = value.split(/[./-]/);
              let dateObject;

              //Check first word is year or not
              if (dateParts[0].length != 4) {
                dateObject = new Date(+dateParts[2], dateParts[1] - 1, +dateParts[0]); //parse in mm/dd/yyyy format 
              } else {
                dateObject = new Date(value);
              }

              if (isUpdateRequest) {
                responseForUpdateRequest.push({ "birth_date": new Date(dateObject) })
              } else {
                convertedResponse.push({ "birth_date": new Date(dateObject) })
              }
            }

            if (key.startsWith("multi_email") && value != undefined) {
              if (isUpdateRequest) {
                merchant_customer_emails.push({ "email": value, "merchantCustomerId": emailExist.customer_id })
              } else {
                merchant_customer_emails.push({ "email": value })
              }
            }

            /** merchant contact json **/
            {

              if ((key == "multi_phone_country_code" && value != undefined) || (key == "multi_phone_number" && value != undefined) || (key == "multi_phone_name" && value != undefined)) {
                let countryObj = await Country.findOne({
                  where: {
                    "name": {
                      [Op.Op.like]: "%" + data[key1]["multi_phone_country_code"]
                    }
                  }, attributes: ['id', 'phone_code']
                });
                countryId = countryObj ? countryObj.id : null;
                countryName = countryObj ? countryObj.phone_code : null;
                phoneNumber = data[key1]["multi_phone_number"];
                phoneName = data[key1]["multi_phone_name"];
                currentContactKey = 0;

                if (!contactParsedKeys.includes(currentContactKey)) {
                  contactParsedKeys.push(currentContactKey);

                  if (isUpdateRequest) {
                    merchant_customer_contacts.push({
                      "mobile_number": phoneNumber,
                      "name": phoneName,
                      "countryId": countryId,
                      "phoneCode": countryName,
                      "merchantCustomerId": emailExist.customer_id
                    });
                  } else {
                    merchant_customer_contacts.push({
                      "mobile_number": phoneNumber,
                      "name": phoneName,
                      "countryId": countryId,
                      "phoneCode": countryName
                    });
                  }
                }
              }

              if (key.startsWith("multi_phone_country_code_") && value != undefined || key.startsWith("multi_phone_number_") && value != undefined
                || key.startsWith("multi_phone_name_") && value != undefined
              ) {

                //Get current value's key number e.g 1,2
                currentContactKey = key.slice(-1);

                if (data[key1]["multi_phone_country_code_" + currentContactKey] != undefined) {
                  let countryObj = await Country.findOne({
                    where: {
                      "name": {
                        [Op.Op.like]: "%" + (data[key1]["multi_phone_country_code_" + currentContactKey])
                      }
                    }, attributes: ['id', 'phone_code']
                  });

                  countryId = countryObj ? countryObj.id : null;
                  countryName = countryObj ? countryObj.phone_code : null;
                } else {
                  countryId = null
                }

                // if (!contactParsedKeys.includes(currentContactKey)) {
                //   contactParsedKeys.push(currentContactKey);

                //   //Make one object of same key
                //   if (isUpdateRequest) {
                //     merchant_customer_contacts.push({
                //       "mobile_number":(countryName != null && "+" + countryName) + " " + data[key1]["multi_phone_number_" + currentContactKey] != undefined ? data[key1]["multi_phone_number_" + currentContactKey] : null,
                //       "name": data[key1]["multi_phone_name_" + currentContactKey],
                //       "countryId": countryId,
                //       "phoneCode": countryName,
                //       "merchantCustomerId": emailExist.customer_id
                //     });
                //   } else {
                //     merchant_customer_contacts.push({
                //       "mobile_number":(countryName != null && "+" + countryName) + " " + data[key1]["multi_phone_number_" + currentContactKey] != undefined ? data[key1]["multi_phone_number_" + currentContactKey] : null,
                //       "name": data[key1]["multi_phone_name_" + currentContactKey],
                //       "countryId": countryId,
                //       "phoneCode": countryName
                //     });
                //   }
                // }
              }
            }

            if (key == "instagram_link" && value != undefined) {
              socialLinkUrl = value;
              socialKeyName = "Instagram";
              merchant_customer_social_links.push({ 'name': socialKeyName, "icon": socialKeyName.toLowerCase(), "url": socialLinkUrl })
            }


            if (key == "facebook_link" && value != undefined) {
              socialLinkUrl = value;
              socialKeyName = "Facebook";
              merchant_customer_social_links.push({ 'name': socialKeyName, "icon": socialKeyName.toLowerCase(), "url": socialLinkUrl })
            }

            if (key == "youtube_link" && value != undefined) {
              socialLinkUrl = value;
              socialKeyName = "Youtube";
              merchant_customer_social_links.push({ 'name': socialKeyName, "icon": socialKeyName.toLowerCase(), "url": socialLinkUrl })
            }

            if (key == "linkedin_link" && value != undefined) {
              socialLinkUrl = value;
              socialKeyName = "linkedIn";
              merchant_customer_social_links.push({ 'name': socialKeyName, "icon": "linkdin", "url": socialLinkUrl })
            }

            if (key == "website_link" && value != undefined) {
              socialLinkUrl = value;
              socialKeyName = "website";
              merchant_customer_social_links.push({ 'name': socialKeyName, "icon": socialKeyName.toLowerCase(), "url": socialLinkUrl })
            }

            
            if (key == "birth_date" && value != undefined) {
              let dateParts = value.split(/[./-]/);
              let dateObject;

              //Check first word is year or not
              if (dateParts[0].length != 4) {
                dateObject = new Date(+dateParts[2], dateParts[1] - 1, +dateParts[0]); //parse in mm/dd/yyyy format 
              } else {
                dateObject = new Date(value);
              }

              if (isUpdateRequest) {
                responseForUpdateRequest.push({ "birth_date": new Date(dateObject) })
              } else {
                convertedResponse.push({ "birth_date": new Date(dateObject) })
              }
            }

            /** merchant social info json  **/
            if (key == "title" && value != undefined) {
              socialTitle = value;
            }

            {
              if (key == "date" && value != undefined) {
                let dateParts = value.split(/[./-]/);
                let dateObjectData;

                //Check first word is year or not
                if (dateParts[0].length != 4) {
                  dateObjectData = new Date(+dateParts[2], dateParts[1] - 1, +dateParts[0]); //parse in mm/dd/yyyy format 
                } else {
                  dateObjectData = new Date(value);
                }

                //   responseForUpdateRequest.push({ "merchant_customer_social_infos": [{ "merchantCustomerId": emailExist.customer_id, "title": socialTitle}] });
                // } else {
                //   convertedResponse.push({ "merchant_customer_social_infos": [{"title": socialTitle,"merchantCustomerId": emailExist.customer_id, "date": dateObjectData }] })
                // }
              }

           
            }

            {
              // if (key.startsWith("multi_postal_code") && value != undefined || key.startsWith("multi_street_name") && value != undefined
              //   || key.startsWith("multi_country") && value != undefined || key.startsWith("multi_state") && value != undefined
              //   || key.startsWith("multi_city") && value != undefined || key.startsWith("multi_house_number") && value != undefined
              //   || key.startsWith("multi_interior_number") && value != undefined || key.startsWith("multi_address_name") && value != undefined) {

              //   currentAddressKey = 0;

              //   if (!addressParsedKeys.includes(currentAddressKey)) {
              //     addressParsedKeys.push(currentAddressKey);

              //     if (isUpdateRequest) {
              //       merchant_customer_main_addresses.push({
              //         "postal_code": data[key1]["multi_postal_code"],
              //         "interior_number": data[key1]["multi_interior_number"],
              //         "house_number": data[key1]["multi_street_number"],
              //         "city": data[key1]["multi_city"],
              //         "state": data[key1]["multi_state"],
              //         "street_name": data[key1]["multi_street_name"],
              //         "merchantCustomerId": emailExist.customer_id,
              //         "country": data[key1]["multi_country"],
              //         "title": data[key1]["multi_address_name"]
              //       })
              //     } else {
              //       merchant_customer_main_addresses.push({
              //         "postal_code": data[key1]["multi_postal_code"],
              //         "interior_number": data[key1]["multi_interior_number"],
              //         "house_number": data[key1]["multi_street_number"],
              //         "city": data[key1]["multi_city"],
              //         "state": data[key1]["multi_state"],
              //         "street_name": data[key1]["multi_street_name"],
              //         "country": data[key1]["multi_country"],
              //         "title": data[key1]["multi_address_name"]
              //       })
              //     }
              //   }
              // }

              //for with key (1,2...)
              if (key.startsWith("multi_postal_code_") && value != undefined || key.startsWith("multi_street_name_") && value != undefined
                || key.startsWith("multi_country_") && value != undefined || key.startsWith("multi_state_") && value != undefined
                || key.startsWith("multi_city_") && value != undefined || key.startsWith("multi_street_number_") && value != undefined
                || key.startsWith("multi_interior_number_") && value != undefined
                || key.startsWith("multi_address_name_") && value != undefined) {

                //Get current value's key number e.g 1,2
                currentAddressKey = key.slice(-1);

                if (!addressParsedKeys.includes(+currentAddressKey) && Number.isInteger(+currentAddressKey)) {

                  addressParsedKeys.push(+currentAddressKey);

                  //Make one object of same key
                  if (isUpdateRequest) {
                    merchant_customer_main_addresses.push({
                      "postal_code": data[key1]["multi_postal_code_" + currentAddressKey],
                      "interior_number": data[key1]["multi_interior_number_" + currentAddressKey],
                      "house_number": data[key1]["multi_street_number_" + currentAddressKey],
                      "city": data[key1]["multi_city_" + currentAddressKey],
                      "state": data[key1]["multi_state_" + currentAddressKey],
                      "street_name": data[key1]["multi_street_name_" + currentAddressKey],
                      "merchantCustomerId": emailExist.customer_id,
                      "country": data[key1]["multi_country_" + currentAddressKey],
                      "title": data[key1]["multi_address_name_" + currentAddressKey]
                    })
                  } else {
                    merchant_customer_main_addresses.push({
                      "postal_code": data[key1]["multi_postal_code_" + currentAddressKey],
                      "interior_number": data[key1]["multi_interior_number_" + currentAddressKey],
                      "house_number": data[key1]["multi_street_number_" + currentAddressKey],
                      "city": data[key1]["multi_city_" + currentAddressKey],
                      "state": data[key1]["multi_state_" + currentAddressKey],
                      "street_name": data[key1]["multi_street_name_" + currentAddressKey],
                      "country": data[key1]["multi_country_" + currentAddressKey],
                      "title": data[key1]["multi_address_name_" + currentAddressKey]
                    })
                  }
                }
              }
            }

            /**merchant additional fields */
            {
              if (key.startsWith("additional_value_")) {
                allowAdditionalFieldAddition = true;
                let custValues = [];
                let selectedStr = key.replace("additional_value_", "");

                let customerCus = await CustomerCustomField.findOne({
                  where: { "name": selectedStr, "merchant_id": merchantId },
                  raw: true, attributes: ['id', 'name', 'field_type_id']
                });

                // type checking of custom field
              
                if (customerCus) {
                  let custFieldVal = await CustomField.findOne({ where: { id: customerCus.field_type_id }, raw: true })

                  // value checking of custom field
                  let customerCustomFieldVal = await CustomerCustomFieldValues.findAll({ where: { "custom_field_id": customerCus.id }, raw: true });
                  let filValues = await customerCustomFieldVal.map(el => custValues.push(el.value));
  
                  additonFieldTypeId = customerCus.field_type_id;
                  if (custFieldVal.name == "Dropdown" || custFieldVal.name == "Checkbox" || custFieldVal.name == "Radio") {
                    additonFieldValue = custValues.includes(value) ? value : null;
                  } else if (custFieldVal.name == "Date") {
                    let dateParts
                    if (value) {
                      dateParts = value.split(/[./-]/);
                    } else {
                      console.log('Value is undefined or null.');
                    }
                    let dateObject;
                    if(dateParts){
                      if (dateParts[0].length != 4) {
                        dateObject = new Date(+dateParts[2], dateParts[1] - 1, +dateParts[0]); //parse in mm/dd/yyyy format 
                      }
                    }
                    //Check first word is year or not
                    else {
                      dateObject = new Date(value);
                    }
                    additonFieldValue = dateObject;
                  } else {
                    additonFieldValue = value;
                  }

                  additionFieldCustomId = customerCus.id
                }

                if (isUpdateRequest) {
                  additionalArray.push({ "merchantCustomerId": emailExist.customer_id, "field_type_id": additonFieldTypeId, "customerCustomFieldId": additionFieldCustomId, "value": additonFieldValue })
                } else {
                  additionalArray.push({ "field_type_id": additonFieldTypeId, "customerCustomFieldId": additionFieldCustomId, "value": additonFieldValue })
                }
              }
            }
          }
          if (isUpdateRequest) {
            responseForUpdateRequest.push({ "send_mail_camp": SendMailCampValue, "contact_as_lead": ContactAsLeadValue })
            responseForUpdateRequest.push({ "merchant_customer_emails": merchant_customer_emails });
            responseForUpdateRequest.push({ "merchant_customer_contacts": merchant_customer_contacts });
            responseForUpdateRequest.push({ "merchant_customer_social_links": merchant_customer_social_links });
            // responseForUpdateRequest.push({ "merchant_customer_social_infos": [{ "merchantCustomerId": emailExist.customer_id, "title": socialTitle, "date": socialInfoDate }] });

            responseForUpdateRequest.push({
              "merchant_customer_main_addresses": merchant_customer_main_addresses
            });

            responseForUpdateRequest.push({ "merchant_customers_relations": [{ "merchantCustomerId": emailExist.customer_id, "merchantId": merchantId }] });
            responseForUpdateRequest.push({ "merchant_customer_tags": [{ "name": tag, "merchantCustomerId": emailExist.customer_id }] });

            if (allowAdditionalFieldAddition) {
              responseForUpdateRequest.push({ "customer_custom_fields_datas": additionalArray });
            }

            responseForUpdateRequest.push({ "merchantCustomerId": emailExist.customer_id })
            finalUpdateArray.push(Object.assign({}, ...responseForUpdateRequest));

          } else {
            convertedResponse.push({ "send_mail_camp": SendMailCampValue, "contact_as_lead": ContactAsLeadValue })
            convertedResponse.push({ "merchant_customer_emails": merchant_customer_emails });
            convertedResponse.push({ "merchant_customer_contacts": merchant_customer_contacts });
            convertedResponse.push({ "merchant_customer_social_links": merchant_customer_social_links });

            // convertedResponse.push({ "merchant_customer_social_infos": { "title": socialTitle, "date": socialInfoDate } });

            convertedResponse.push({ "merchant_customer_main_addresses": merchant_customer_main_addresses });

            convertedResponse.push({ "merchant_customers_relations": [{ "merchantId": merchantId, "customerNumber": newCustomerNumber }] });
            convertedResponse.push({ "merchant_customer_tags": { "name": tag } });

            if (allowAdditionalFieldAddition) {
              convertedResponse.push({ "customer_custom_fields_datas": additionalArray });
            }

            finalCreateArray.push(Object.assign({}, ...convertedResponse));
          }
        }
        return { "created_record_request": finalCreateArray, "merchant_user_id": merRecord.merchant_user_id, "updated_record_request": finalUpdateArray, "uploadId": merRecord.id, "module_name": merRecord.module_name };
      
      
    }

            
  //Send Email to user
  async sendQueueEmail(userId, merchantId, uploadModuleId, moduleName,req,url='',fileNamOnly='',languages='en') {

    let billingAdd = "";

    const userInfo = await MerchantUser.findOne({
      where: {
        id: userId
      }
    });

    const merInfo = await Merchant.findOne({
      where: {
        id: merchantId
      },
      include: ['merchant_details']
    });

    // Notify user
    {
      if (merInfo.merchant_details && merInfo.merchant_details.length > 0) {
        billingAdd = merInfo.merchant_details[0]['billing_address'] != null ? merInfo.merchant_details[0]['billing_address'] : "";
      } else {
        billingAdd = "";
      }
      console.log(languages,'<<<languages')

      if (moduleName == 'downloadContact') {
              let notificationObj = {
                  "fromMerchantId":merchantId,
                  "toMerchantId": merchantId,
                  "module": "contact",
                  "description": `Download your contact list Click <a target="_blank" href="${url}" >here</a>.`,
                  "read_by": userId
                  // "link": `${url}">here</a>.`,
                }
                this.createNotification(notificationObj,req)
                const emailData = {};
                emailData.template = languages == 'en' ? "B - Your File is Ready for Download in your Osmos CRM Workspace!" : 'B - El archivo está listo para su descarga en el espacio de trabajo de Osmos CRM';
                emailData.to = userInfo.email;
                emailData.templateProperties = {};
                emailData.templateProperties.person = {};
                emailData.templateProperties.person.firstName = userInfo.fname ? userInfo.fname : '' + ' ' + userInfo.lname ? userInfo.lname : '';
                emailData.templateProperties.download_url = fileNamOnly;
                this.sendEmail(emailData);
        
        } else {
          let object = {
            "fromMerchantId": merInfo.id,
            "toMerchantId": merInfo.id,
            "moduleId": uploadModuleId,
            "module": moduleName == "contact" ? "csv_upload" :moduleName =='item_module'?"item_csv_upload": "lead_csv_upload",
            "description": "Your contact is uploaded successfully",
            "read_by": userId
          }
          
          await this.createNotification(object, req);
          const emailData = {};
          emailData.template = languages == 'en' ? "B - Your Uploaded File is Ready in your Osmos CRM Workspace!" : "B - ¡Tu Archivo Cargado está Listo en tu Espacio de Trabajo de Osmos CRM!";
          emailData.to = userInfo.email;
          emailData.templateProperties = {};
          emailData.templateProperties.account = {};
          emailData.templateProperties.person = {};
          emailData.templateProperties.person.firstName = userInfo.fname ? userInfo.fname : '' + ' ' + userInfo.lname ? userInfo.lname : '';
          emailData.templateProperties.person.company = merInfo.business_name;
          emailData.templateProperties.person.email = userInfo.email;
          emailData.templateProperties.account.mailingAddress = billingAdd;
          await this.sendEmail(emailData);
        }

    }
  }
  
  /**  download tmp files */
  /**  download tmp files */

  async tempfileDownloadS3(csvHeader,formattedData,merchantId,moduleName,userId,req,languages){

    const csv = [csvHeader, ...formattedData]
    .map((row) => row.join(','))
    .join('\n');
    try {
      const filePath = path.join(dirname, 'public', 'assets', 'osmos_contactlistcsv.csv');
      fs.writeFile(filePath, csv, "utf-8", (err) => {
        if (err) console.log(err);
      })
      setTimeout(async ()=>{
        AWS.config.update({
          accessKeyId: process.env.S3AWS_ACCESS_KEY,
          secretAccessKey: process.env.S3AWS_SECRET_ACCESS_KEY,
          region: process.env.S3REGION,
        });
        const s3 = new AWS.S3();
        const fileContent = fs.readFileSync(filePath);
        const timeStampInMs = new Date().getTime();
        const filename = "temp/" + timeStampInMs + '_' + 'contactlist.csv';
        const fileNamOnly = timeStampInMs + '_' + 'contactlist.csv';
        const s3uploadparams = {
          Bucket: process.env.S3BUCKET + '/' + AppConstant.S3CONTACTDOWNLOADCSV,
          Key: filename,
          Body: fileContent,
        } 
        // return
        s3.upload(s3uploadparams, async (err, data) => {
          if (err) {
            console.error('Error uploading file to S3:', err);
          } else {
            let url = data.Location;
            fs.unlink(filePath, (unlinkErr) => {
              if (unlinkErr) {
                console.log(unlinkErr);
              } else {
                console.log("File removed");
              }
            });
           await this.sendQueueEmail(userId,  merchantId, userId, moduleName,req, url, fileNamOnly,languages);
          }
        });
      },2000)
    } catch(err) {
      console.log(err)
    }
}


  /** parse csv file */
  

  
  
  async  parseCsvFile(keyName, selectedColumn, module, countryName) {
    let rows = [];
    const params = {
      Bucket: `${process.env.S3BUCKET}/${process.env.S3CONTACTCSV}`,
      Key: keyName,
    };
  
    console.log(params, 'Fetching CSV file from S3...3333');
  
    let selectedCol = JSON.parse(selectedColumn);
  
    try {
      // Read file as buffer
      const data = await s3.getObject(params).promise();
      
      // 🔹 Step 1: Auto-detect encoding (UTF-8, ISO-8859-1, Windows-1252, etc.)
      const detectedEncoding = chardet.detect(data.Body) || 'utf-8';
      console.log(`Detected encoding: ${detectedEncoding}`);
  
      // 🔹 Step 2: Convert encoding to UTF-8
      const csvContent = iconv.decode(data.Body, detectedEncoding);
  
      return new Promise((resolve, reject) => {
        csv.parseString(csvContent, { headers: true, trim: true, skipEmptyLines: true })
          .on('data', (data) => {
            let filteredContactInfo = Object.fromEntries(
              Object.entries(data).filter(([key, value]) => value.trim() !== '')
            );
  
            if (!filteredContactInfo['Phone Country Code']) {
              filteredContactInfo['Phone Country Code'] = countryName;
            }
  
            let cleanedData = {};
            for (const key in filteredContactInfo) {
              const cleanedKey = key.trim();
              cleanedData[cleanedKey] = filteredContactInfo[key];
            }
  
            let nobj = {}; // Ensure a new object is created for each row
  
            if (selectedCol) {
              for (let key in selectedCol) {
                if (module === 'item_module') {
                  nobj[key.toLowerCase()] = cleanedData[selectedCol[key]];
                } else {
                  if (
                    [
                      "email",
                      "phone_number",
                      "name",
                      "country_code",
                      "house_number",
                      "interior_number",
                      "street_name",
                      "city",
                      "state",
                      "country",
                      "postal_code",
                      "address_name",
                    ].includes(key)
                  ) {
                    const multiObj = selectedCol[key].split(",");
                    if (key === "email") {
                      nobj["emailExist"] = true;
                    }
  
                    for (let key1 of multiObj) {
                      let lowerCaseWord = key1.toLowerCase().replace(/\s/g, "_");
                      let csvKey = key1;
                      if (filteredContactInfo[csvKey]) {
                        nobj["multi_" + lowerCaseWord] = filteredContactInfo[csvKey];
                      }
                    }
                  } else {
                    nobj[key.toLowerCase()] = filteredContactInfo[selectedCol[key]];
                  }
                }
              }
              rows.push(nobj);
            } else {
              rows.push(filteredContactInfo);
            }
          })
          .on('end', () => resolve(rows))
          .on('error', (err) => {
            console.error('CSV parsing error:', err);
            reject('CSV parse process failed');
          });
      });
    } catch (err) {
      console.error('S3 File Read Error:', err);
      throw new Error('Failed to fetch CSV from S3');
    }
  }
  


  /** parse csv file */
  parseCsvFileItems(keyName, selectedColumn) {
    let rows = [];
    let nobj = {};

    const params = {
      Bucket: process.env.S3BUCKET + '/' + process.env.S3CONTACTCSV, // pass your bucket name
      Key: keyName,
    };

    let selectedCol = JSON.parse((selectedColumn));

    //for testing logic
    //let selectedCol = JSON.parse(JSON.stringify(selectedColumn));
    const csvFile = s3.getObject(params).createReadStream();

    return new Promise((resolve, reject) => {
      const parser = csv.parseStream(csvFile, { headers: true }).on("data", function (data) {
        if (selectedCol != null) {
          for (let key in selectedCol) {
            nobj[key.toLowerCase()] = data[selectedCol[key]];

            
          }
          rows.push(nobj);
          nobj = {};

        } else {
          rows.push(data)
        }
      }).on("end", async function () {
        resolve(rows)
      }).on("error", function () {
        reject('csv parse process failed')
      });
    })
  }

  fileUploadS3(file = [], bucket, bucketURL, acl = null, multiFile = false) {
    return new Promise((resolve, reject) => {

      if (AppConstant.S3IMAGEUPLOAD) {
        if (!multiFile) {
          file = [file.files];
        }

        if (file.length > 0) {
          const imgArr = [];

          file.forEach((element) => {

            const timeStampInMs = new Date().getTime();
            const filename = timeStampInMs + '_' + element.name.replace(' ', '_');

            fs.readFile(element.path, (err, data) => {
              if (err) {
                reject(err);
              }

              const params = {
                Bucket: bucket.Bucket, // pass your bucket name
                Key: filename,
                Body: data,
              };

              if (acl != null) {
                params['ACL'] = 'public-read';
              }

              s3.putObject(params, function (s3Err, data) {
                if (s3Err) {
                  reject(s3Err);
                }
                const fileObj = {
                  'key': "files",
                  'filename': filename,
                  'filepath': bucketURL + filename,
                };
                // this condition is in question
                // and answer image please dont remove
                if (bucket.flag == 'questionimage' ||
                  bucket.flag == 'answerimage') {
                  let obj;
                  if (bucket.flag == 'questionimage') {
                    obj = {
                      'image_path': filename,
                    };
                  }
                  if (bucket.flag == 'answerimage') {
                    obj = {
                      'image_original_name': element.name,
                      'image_path': filename,
                    };
                  }
                  imgArr.push(obj);
                } else {
                  imgArr.push(fileObj);
                }
                if (imgArr.length == file.length) {
                  resolve(imgArr);
                }
              });
            });
          });
        } else {
          resolve([]);
        }
      } else {
        const imgArr = [];

        for (let i = 0; i < file.length; i++) {
          const timeStampInMs = new Date().getTime();
          const filename = timeStampInMs + '_' + file[i].name.replace(' ', '_');
          const oldpath = file[i].path;
          const newpath = 'public/' + bucket.Bucket + '/' + filename;
          mv(oldpath, newpath, function (err) {
            if (err) throw err;
          });
          const fileObj = {
            'originalName': file[i].name,
            'filename': filename,
          };
          if (bucket.flag == 'questionimage' ||
            bucket.flag == 'answerimage') {
            let obj;
            if (bucket.flag == 'questionimage') {
              obj = {
                'image_path': filename,
              };
            }
            if (bucket.flag == 'answerimage') {
              obj = {
                'image_original_name': file[i].name,
                'image_path': filename,
              };
            }
            imgArr.push(obj);
          } else {
            imgArr.push(fileObj);
          }
        }
        resolve(imgArr);
      }
    });
  };

  uploadFilesInBackground(params,bucket) {
    console.log(params,'params params')

    return new Promise((resolve,reject)=>{
     
      s3.putObject(params, function (s3Err, data) {
        if (s3Err) {
          reject(s3Err);
        }
        console.log(data , 'sssss33333')
      
        resolve(data);

      });
    })
   
  }

  // Sent notification
  createNotification(object, req) {
    return new Promise(async (resolve, reject) => {
      try {
        // let notificationRecord = await Notification.create({
        //   "fromMerchantId": Number(object.fromMerchantId),
        //   "toMerchantId": Number(object.toMerchantId),
        //   "moduleId": object.moduleId,
        //   "module": object.module,
        //   "description": object.description,
        //   "is_read": 0,
        //   "read_by": object.read_by
        // });

        // await this.sendSocketRequest(req);
        resolve(true);
      } catch (error) {
        reject(error,'nnnnnnnnnnnnnnnnnnnnnnnnn'); // Reject the promise with the error
      }
    });
  }



  async getMerchantPlanLimitaions(merchantId, module) {
    const merchantData = await Merchant.findOne({ include: [PlanPrice], where: { id: merchantId } });
    const planDetails = await Plan.findOne({ include: [Addon], where: { id: merchantData?.plan_price?.planId } });
    const merchantAddons = await MerchantAddon.findAll({ where: { merchantId: merchantId }, include: [{ model: Addon }] });
    let restRecords = 0;

    if(planDetails?.pay_as_you_go != 1) {
      let totalContacts = 0;
      let totalLeads = 0;
      let totalQuotes = 0;
      let totalItems = 0;

  
      for (let i = 0; i < planDetails?.addons?.length; i++) {
        const addonData = planDetails.addons[i];
        if (addonData.contacts > 0) {
          totalContacts = totalContacts + addonData.contacts;
        } else if (addonData.contacts == 0) {
          totalContacts = totalContacts + 100000000000000000;
        }
        if (addonData.quotes > 0) {
          totalQuotes = totalQuotes + addonData.quotes;
        } else if (addonData.quotes == 0) {
          totalQuotes = totalQuotes + 100000000000000000;
        }
  
        if (addonData.leads > 0) {
          totalLeads = totalLeads + addonData.leads;
        } else if (addonData.leads == 0) {
          totalLeads = totalLeads + 100000000000000000;
        }
  
        if (addonData.items > 0) {
          totalItems = totalItems + addonData.items;
        } else if (addonData.items == 0) {
          totalItems = totalItems + 100000000000000000;
        }
      }
  
      for (let i = 0; i < merchantAddons.length; i++) {
        const addonData = merchantAddons[i].addon;
        if (addonData?.contacts > 0) {
          totalContacts = totalContacts + addonData.contacts;
        } else if (addonData?.contacts == 0) {
          totalContacts = totalContacts + 100000000000000000;
        }
        if (addonData?.quotes > 0) {
          totalQuotes = totalQuotes + addonData.quotes;
        } else if (addonData?.quotes == 0) {
          totalQuotes = totalQuotes + 100000000000000000;
        }
  
        if (addonData?.leads > 0) {
          totalLeads = totalLeads + addonData.leads;
        } else if (addonData?.leads == 0) {
          totalLeads = totalLeads + 100000000000000000;
        }
  
        if (addonData?.items > 0) {
          totalItems = totalItems + addonData.items;
        } else if (addonData?.items == 0) {
          totalItems = totalItems + 100000000000000000;
        }
      }
  
      let planStartDate;      
      const planEndDate = moment(new Date(merchantData.plan_end_date)).unix();
      planStartDate = moment(new Date(merchantData.plan_end_date)).add(-1, 'months').unix();
      const today = moment(new Date()).unix();
      if (planEndDate >= today) {
      } else {
        await Merchant.update({ 'plan_start_date': this.addDays(0) }, { where: { id: merchantId } });
        planStartDate = this.addDays(0);
      }
      if (module == 'contacts') {
        const getRecords = await MerchantCustomerRelation.findAll({
          where: {
            merchantId: merchantId,
            created_at: {
              [Op.Op.gte]: planStartDate,
              [Op.Op.lte]: this.addDays(0),
            }
          },
          attributes: ['id'],
          paranoid: false
        });
        console.log('--------------------------------')
        console.log(totalContacts,'<<<<totalContacts');
        restRecords = totalContacts - getRecords.length;
        console.log('--------------------------------')
          if (getRecords.length >= totalContacts) {
            return false;
          }
      }
  
      if (module == 'quotes') {
        const getRecords = await MerchantCustomerQuotes.findAll({
          where: {
            merchantId: merchantId,
            created_at: {
              [Op.Op.gte]: planStartDate,
              [Op.Op.lte]: this.addDays(0),
            }
          },
          attributes: ['id'],
          paranoid: false
        });
        if (getRecords.length >= totalQuotes) {
          return false;
        }
      }
  
      if (module == 'leads') {
        const getRecords = await MerchantCustomerLeads.findAll({
          where: {
            merchantId: merchantId,
            created_at: {
              [Op.Op.gte]: planStartDate,
              [Op.Op.lte]: this.addDays(0),
            }
          },
          attributes: ['id'],
          paranoid: false
        });
        if (getRecords.length >= totalLeads) {
          return false;
        }
      }
  
      if (module == 'items') {
        const getRecords = await Item.findAll({
          where: {
            merchantId: merchantId,
            created_at: {
              [Op.Op.gte]: planStartDate,
              [Op.Op.lte]: this.addDays(0),
            }
          },
          attributes: ['id'],
          paranoid: false
        });
        if (getRecords.length >= totalItems) {
          return false;
        }
      }
    }

    return {
      boolValue: true,
      limit: restRecords
    };
  }

  addDays(number, $date = '') {
    let newDate = new Date();
    if($date) {
      newDate = new Date($date);
      if(typeof number === 'string') {
        number = parseInt(number);
      }    
    }
    return new Date(newDate.setDate(newDate.getDate() + number));
  }
  addMonths(number, $date = '') {
    let newDate = new Date();
    if($date) {
      newDate = new Date($date);
      if(typeof number === 'string') {
        number = parseInt(number);
      }    
    }
    return new Date(newDate.setMonth(newDate.getMonth() + number));
  }
  
  async createPayAsGoInvoice(customerStripeId, trialEndDate, description, merchantId, moduleName, validate = false) {
    const trialPlanEndDate = new Date(trialEndDate);
    const todaysDate = new Date();
    const merchantRemainingDays = Math.ceil((todaysDate.getTime() - trialPlanEndDate.getTime()) / (1000 * 60 * 60 * 24));   
    if(merchantRemainingDays >= 1) {
      const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
      if(validate) {
        const customerBalance = await stripe.customers.listBalanceTransactions(
          customerStripeId, {
            limit: 1
          }        
        );
        if(customerBalance) {
          if(customerBalance.data.length > 0) {
            if((customerBalance.data[0].ending_balance/100) <= 25) {
              return true;
            } else {
              return false;
            }
          }
        }
        return true;
      } else {
        const customerBalance = await stripe.customers.createBalanceTransaction(
          customerStripeId,
          {
            amount: (1 * 100),
            currency: 'usd',
            description: description
          }
        );
        const merchantData = await Merchant.findOne({where: {id: merchantId}});
        let updateMerchantData = {contacts: 0, quotes: 0};
        if(merchantData.pay_as_you_go_counter) {
          let explodPayAsYouGoCounter = JSON.parse(merchantData.pay_as_you_go_counter);          
          if(moduleName == 'contact') {
            updateMerchantData.contacts = explodPayAsYouGoCounter.contacts + 1;             
          }
          if(moduleName == 'quote') {
            updateMerchantData.quotes = explodPayAsYouGoCounter.quotes + 1;
          }
        } else {
          if(moduleName == 'contact') {
            updateMerchantData.contacts = 1;
          }
          if(moduleName == 'quote') {
            updateMerchantData.quotes = 1;
          }
        }
        await Merchant.update({'pay_as_you_go_counter': JSON.stringify(updateMerchantData)},{where: {id: merchantId}});
        try {          
          if(customerBalance) {
            if((customerBalance.ending_balance/100) >= 25) {
              await stripe.invoiceItems.create({
                customer: customerStripeId,
                amount: 0,
                currency: "usd",
                description: "Pay as you go combined invoice"
              });
              const craetedInvoice = await stripe.invoices.create({            
                customer: customerStripeId,                                 
              });
              if(craetedInvoice) {
                await stripe.invoices.pay(
                  craetedInvoice.id
                );
                updateMerchantData = {contacts: 0, quotes: 0};
                await Merchant.update({'pay_as_you_go_counter': JSON.stringify(updateMerchantData)},{where: {id: merchantId}});
              }
            }
          }
        } catch(err) {
          console.log(err);
        }
      }
    } else {
      return true;
    }
  }

  async send(requestBody){    
    console.log(requestBody);
    
    SendGrid.setApiKey(process.env.SEND_GRID_KEY);
    SendGridClient.setApiKey(process.env.SEND_GRID_KEY);
    SendGridClient.setDefaultHeader('Authorization', `Bearer ${process.env.SEND_GRID_KEY}`);
    SendGridClient.setDefaultRequest({ url: 'https://api.sendgrid.com/', baseUrl: 'https://api.sendgrid.com/' });

    return new Promise((resolve, reject) => {
      //ES6
      SendGrid.send(requestBody).then((res) => {
        console.log(res);
        resolve(res)
      }).catch((err) => {
        console.log(err.response.body)
        reject(err)
      });
    })
  }
  async findCouponById(body, paranoid = true, order = ['created_at', 'desc']) {
      return await Coupon.findOne({where: body, paranoid: paranoid, order: [order]});
  }

  async findMerchantCouponById(body, paranoid = true, order = ['created_at', 'desc']) {
    return await MerchantCouponCode.findOne({ where: body, paranoid: paranoid, order: [order] });    
}
}
