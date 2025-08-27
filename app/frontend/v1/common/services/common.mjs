/* eslint-disable max-len */
/* eslint-disable new-cap */
'use strict';
import * as ResponseModule from './response.mjs';
// import {AppConstant} from '../utilities/app.constants.mjs';
import { AppConstant } from '../../common/utilities/app.constants.mjs';
import { Language } from '../../modules/language/language.model.mjs';
import { User } from '../../modules/user/user.model.mjs';
import { UserUdid } from '../../modules/user/userudid.model.mjs';
import syncLoop from 'sync-loop';
import mv from 'mv';
import AWS from 'aws-sdk';
import fs from 'fs';
import Op from 'sequelize';
import CryptoJS from 'crypto-js';
import request from 'request';
import Sequelize from 'sequelize';

const s3 = new AWS.S3({
  accessKeyId: process.env.S3AWS_ACCESS_KEY,
  secretAccessKey: process.env.S3AWS_SECRET_ACCESS_KEY,
});

console.log(process.env.S3AWS_SECRET_ACCESS_KEY,'process.env.S3AWS_SECRET_ACCESS_KEY1111111111')
/**
 * A class that can return the number 10
 */
export default class Common {
  key = "ewr2fk3vsdhf34713TfGsjdkfkjfsdfA";
  iv = "WeRT456GhgtrvDsE";
  /**
   * Create User
   * @param  {object} modal
   */
  constructor(modal) {
    this.request;
    this.response;
    this.Modal = modal;
    this.index = this.index.bind(this);
    this.createSearchPaginationArr = this.createSearchPaginationArr.bind();
    //this.language = this.language.bind();
  }

  /**
  * Common Function for Create Record
  * @return {object} Promise
  */
  create() {
    return new Promise((resolve, reject) => {
      const dataModal = new this.Modal(this.request.body);
      dataModal.save().then((data) => {
        resolve(data);
      }).catch((err) => {
        reject(err);
      });
    });
  }

  /**
   * Retrieve and return all records from the database.
   * @return  {object} Promise
   */
  findAll() {
    return new Promise((resolve, reject) => {
      let whereObj = {};
      if (this.request.reqArr) {
        whereObj = this.request.reqArr;
      }
      whereObj.deleted = false;
      this.Modal.find(whereObj).then((data) => {
        resolve(data);
      }).catch((err) => {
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
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      let whereObj = {};
      if (this.request.reqArr) {
        whereObj = this.request.reqArr;
        this.Modal.aggregate(whereObj).exec((err, data) => {
          this.returnData(req, res, resolve, reject, err, data);
        });
      } else {
        this.Modal.find().exec((err, data) => {
          this.returnData(req, res, resolve, reject, err, data);
        });
      }
    });
  }
  /**
  * return data
  * @param {object} resolve
  * @param {object} reject
  * @param {object} err
  * @param {Array} data
  */
  returnData(req, res, resolve, reject, err = null, data = []) {
    if (err) {
      reject(this.preparedPayload(req, res, err, 0));
    } else {
      resolve(this.preparedPayload(req, res, data, 1));
    }
  }

  /**
   * Find a single record with a reference id.
   * @return {object} Promise
   */
  findOne() {
    return new Promise((resolve, reject) => {
      this.Modal
        .findOne({ _id: this.request.params.id }).then((data) => {
          resolve(data);
        }).catch((err) => {
          reject(err);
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
        this.request.body, { new: true, runValidators: true })
        .then((data) => {
          resolve(data);
        }).catch((err) => {
          reject(err);
        });
    });
  }

  /**
   * Update a record identified by the reference id in the request
   * @return {object} Promise
   */
  update() {
    return new Promise((resolve, reject) => {
      this.Modal.findByIdAndUpdate(this.request.params.id, this.request.body,
        { new: true })
        .then((data) => {
          resolve(data);
        }).catch((err) => {
          reject(err);
        });
    });
  }

  /**
   * Datele a record identified by the reference id in the request
   * @return {object} Promise
   */
  delete() {
    if (AppConstant.SOFTDELETE == true) {
      return new Promise((resolve, reject) => {
        try {
          this.request.body.status = 2;
          this.request.body.updated_date = new Date();
          this.Modal
            .findByIdAndUpdate(this.request.params.id, this.request.body,
              { new: true, runValidators: true })
            .then((data) => {
              resolve(data);
            }).catch((err) => {
              reject(err);
            });
        } catch (error) {
          reject(error);
        }
      });
    } else {
      return new Promise((resolve, reject) => {
        try {
          this.Modal.findByIdAndRemove(this.request.params.id)
            .then((data) => {
              resolve(data);
            }).catch((err) => {
              reject(err);
            });
        } catch (error) {
          reject(error);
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
  preparedPayload(req, res, inputObj, success) {
    return new Promise((resolve, reject) => {
      if (success) {
        if (this.request.requestType && this.request.requestType === 'return') {
          resolve(inputObj);
        } else {
          ResponseModule.respSuccess(req, res, inputObj);
        }
      } else {
        if (this.request.requestType && this.request.requestType === 'return') {
          reject(inputObj);
        } else {
          ResponseModule.respError(req, res, inputObj);
        }
      }
    });
  }

  /**
   * Find a unique record with a object.
   * @return {object} Promise
   */
  bulkUpdate() {
    return new Promise((resolve, reject) => {
      // create array of id
      const criteria = {
        _id: { $in: this.request.ids },
      };
      // value update here
      const setValue = {};
      if (this.request.action == 'update') {
        setValue['status'] = this.request.value;
      }
      if (this.request.action == 'delete') {
        setValue['status'] = this.request.value;
      }
      if (Object.keys(setValue).length > 0) {
        this.Modal
          .update(criteria, setValue, { multi: true })
          .then((data, err) => {
            if (err) {
              reject(err);
            } else {
              resolve(data);
            }
          });
      } else {
        reject(err);
      }
    });
  }

  /**
   * Get Count from modal
   * @return {object} Promise
   */
  getCount() {
    return new Promise((resolve, reject) => {
      this.Modal.countDocuments({ deleted: false })
        .then((data) => {
          resolve(data);
        }).catch((err) => {
          reject(err);
        });
    });
  }

  /**
  * Get Slug from modal
  * @param {String} title
  * @param {String} fieldName
  * @param {String} id
  * @param {object} dataModal
  * @return {object} Promise
  */
  slug(title, fieldName, id = null, dataModal) {
    const slug = title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');
    const query = {
      where:
      {
        status: 1,
        slug: {
          [Op.Op.like]: slug + '%'
        }
      }
    };
    //query[fieldName] = new RegExp(slug, 'i');
    return new Promise((resolve, reject) => {
      dataModal.findAll(query).then((data) => {
        const originalSlug = slug;
        const latestSlug = this.recursiveSlug(data, originalSlug, slug, 0, id);
        resolve(latestSlug);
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
        if (data[i].slug == slug && data[i]._id != id) {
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
  fileUploadS3(file = [], bucket, bucketURL, acl = null) {
    return new Promise((resolve, reject) => {
      if (AppConstant.S3IMAGEUPLOAD) {
        if (file.length > 0) {
          const imgArr = [];
          file.forEach((element) => {
            const timeStampInMs = new Date().getTime();
            const filename = timeStampInMs + '_' + element.originalname;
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
                  'key': element.fieldname,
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
                      'image_original_name': element.originalname,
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
          const filename = timeStampInMs + '_' + file[i].originalname;
          const oldpath = file[i].path;
          const newpath = 'public/' + bucket.Bucket + filename;
          mv(oldpath, newpath, function (err) {
            if (err) throw err;
          });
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
   * Search API Object Created
   * @param {object} obj
   * @param {object} fieldArr
   * @param {object} extraObj
   * @param {object} modelObj
   * @param {object} unwindArr
   * @param {object} anotherParams
   * @return {object} Promise
   */
  createSearchPaginationArr(obj, fieldArr, extraObj = null, modelObj = {},
    unwindArr = [], anotherParams = {}) {
    const data = obj;
    let reqArr = {};
    let query = {};
    if (obj.where) {
      if (!obj.where.status) {
        obj.where.status = { [Op.Op.in]: [0, 1] }
      }
      query = obj.where;
    } else {
      query = {
        'status': { [Op.Op.in]: [0, 1] },
      };
    }

    /*
    // if population use then
    if (modelObj && modelObj.obj && Object.keys(modelObj.obj).length > 0) {
      reqArr = reqArr.concat(QueryBuilder.lookup(modelObj.obj));
    }
    // if unwind use then
    if (unwindArr.length > 0) {
      unwindArr.forEach((element) => {
        reqArr = reqArr.concat(QueryBuilder.unwind('', element.value));
      });
    }

    // if another params use then
    if (anotherParams && Object.keys(anotherParams).length > 0) {
      const params = Object.keys(anotherParams);
      params.forEach((el) => {
        query[el] = anotherParams[el];
      });
    }
    if (extraObj != null && extraObj.hasOwnProperty('unwind') ) {
      reqArr.push(extraObj.unwind);
      if (extraObj.hasOwnProperty('params')) {
        query[extraObj.params.field] = extraObj.params.value;
      }
    }
    */
    // filter status query
    if (data && data.filter && Object.keys(data.filter).length > 0) {
      const Obj = Object.keys(data.filter);
      Obj.forEach((element) => {
        if (element && data.filter[element] && data.filter[element].$in && data.filter[element].$in.length > 0) {
          query[element] = data.filter[element].$in;
        } else {
          query[element] = data.filter[element];
        }
      });
    }
    if (data.sWhere && data.sWhere != undefined && data.sWhere != null && data.sWhere != '') {
      data.sWhere.forEach((element) => {
        if(element.value.length) {
          query[element.name] = element.value;
        } else {
          query[element.name] = { [Op.Op.like]: '%' + element.value + '%' };
        }        
      })
    }
    // search query
    if (data.search && data.search != undefined && data.search != null && data.search != '') {
      const searchQuery = [];
      fieldArr.forEach((element) => {
        const Obj = {};
        // if(!element.model) {
          if (element.type == 'string') {
            //Obj[element.field] = {$regex: data.search, $options: 'i'};
            Obj[element.field] = { [Op.Op.like]: '%' + data.search + '%' };
          } else if (element.type == 'number' &&
            !isNaN(parseInt(data.search))) {
            Obj[element.field] = data.search;
            //Obj[element.field] = parseInt(data.search);
          } else if (element.type == 'join') {
            searchQuery.push(Sequelize.where(Sequelize.fn("concat", Sequelize.col(element.field1), '', Sequelize.col(element.field2)), {
                [Op.Op.like]: '%'+data.search.replace(' ','')+'%'
              })
            );
          }
          if (Object.keys(Obj).length > 0) {
            searchQuery.push(Obj);
          }
        // } else {
        //   let index = 0;
        //   data.include.forEach((inc) => {
        //     const searchQuery1 = [];
        //     if(element.model === inc.model.name) {
        //       if(!data.include[index].where) {
        //         data.include[index].where = []
        //       } 
        //       const ObjW = {};
        //       if (element.type == 'string') {
        //         ObjW[element.field] = { [Op.Op.like]: '%' + data.search + '%' };
        //       } else if (element.type == 'number' && !isNaN(parseInt(data.search))) {
        //         ObjW[element.field] = data.search;
        //       }
        //       searchQuery.push(ObjW);
        //       data.include[index].where[Op.Op.or];
        //     }
        //     index++;
        //   })
        // }        
      });
      query[Op.Op.or] = searchQuery;
    }
    reqArr.where = query;

    if (data.include) {
      reqArr.include = data.include;
    }
    
    reqArr.raw = true;
    if (data.raw) {
      reqArr.raw = data.raw;
    }
    if (data.rawNest) {
      reqArr.raw = false;
    }

    if (data.nest) {
      reqArr.nest = true;
    }
    if (data.attributes) {
      reqArr.attributes = data.attributes;
    }

    //reqArr.push({where: query});
    // sort & order query
    const sort = [];
    if (data.sortField && data.sortOrder) {

      if (data.sortOrder == 'rand') {
        // sort.push(Sequelize.literal('rand()'));
        sort.push(Sequelize.literal('rand()'));
      } else if (data.sortOrder == 'custom') {
        // sort.push(Sequelize.literal('rand()'));
        sort.push(Sequelize.literal('FIELD(id,' + data.sortField.join(",") + ') DESC'));
      }
      else if (data.sortField === 'created_at' && data.sortField === 'updated_at') {
        sort.push(Sequelize.literal(data.sortField + ' ' + data.sortOrder.toUpperCase()));
      }
      else if(data.sortField == 'firstname') {
        if(data.subModel) {
          sort.push(Sequelize.literal(data.subModel + '.firstname ' + data.sortOrder.toUpperCase() + ', ' + data.subModel + '.lastname ' + data.sortOrder.toUpperCase()));
        } else {
          sort.push(Sequelize.literal('firstname ' + data.sortOrder.toUpperCase() + ', lastname ' + data.sortOrder.toUpperCase()));
        }    
      } else if(data.sortField == 'fname') {
        if(data.subModel) {
          sort.push(Sequelize.literal(data.subModel + '.fname ' + data.sortOrder.toUpperCase() + ', ' + data.subModel + '.lname ' + data.sortOrder.toUpperCase()));
        } else {
          sort.push(Sequelize.literal('fname ' + data.sortOrder.toUpperCase() + ', lname ' + data.sortOrder.toUpperCase()));
        }                  
      } else if(data.sortField == 'customer_organization_sort') {
        sort.push( [ 'merchant_organization_members', 'merchant_organization', 'name', data.sortOrder.toUpperCase() ]  )
      } else if(data.useLiteral) {
        sort.push(Sequelize.literal(data.sortField + ' ' + data.sortOrder.toUpperCase()));
      } else if(data.useLiteralAsItis) {
        sort.push(Sequelize.literal(data.sortField));
      } else {        
        if(data.sortField) {
          sort.push(Sequelize.literal('`'+data.sortField + '` ' + data.sortOrder.toUpperCase()));
        }        
      }      
      //reqArr.push({order: sort});
    } else {
      //  Default sorting
      // reqArr.order = ['id'];
      sort.push(Sequelize.literal('`id` ASC'));
    }

    reqArr.order = [sort];

    if (data.groupby) {
      reqArr.group = data.groupby;
    }
    reqArr.search = false;
    if (data.pagination == true) {
      //  pagination
      //reqArr.push({offset: data.skip || AppConstant.SKIP});
      //reqArr.push({limit: data.limit || AppConstant.LIMIT});
      reqArr.distinct = true;
      reqArr.search = true;
      reqArr.offset1 = (data.skip || AppConstant.SKIP);
      reqArr.offset1 = data.page ? (data.page - 1) * data.limit : AppConstant.SKIP;
      reqArr.limit1 = (data.limit || AppConstant.LIMIT);
      // if(data.search && data.search != undefined && data.search != null && data.search != '') {
      //   reqArr.search = true;
      //   reqArr.offset1 = (data.skip || AppConstant.SKIP);
      //   reqArr.offset1 = data.page ? (data.page - 1) * data.limit : AppConstant.SKIP;
      //   reqArr.limit1 = (data.limit || AppConstant.LIMIT);
      // } else {
      //   reqArr.offset = (data.skip || AppConstant.SKIP);
      //   reqArr.offset = data.page ? (data.page - 1) * data.limit : AppConstant.SKIP;
      //   reqArr.limit = (data.limit || AppConstant.LIMIT);        
      // }
    }

    if (data.distinct) {
      reqArr.attributes = [ [Sequelize.fn('DISTINCT', Sequelize.col(data.distinct)), data.distinct_col], "*" ];
    }
    return reqArr;
  }
  /**
  * @param  {object} arrTableFields
  * @param  {object} pkIds
  * @param  {object} check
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
   * Find a unique record with a object.
   * @return {object} Promise
   */
  checkUnique() {
    return new Promise((resolve, reject) => {
      let whereObj = {};
      if (this.request.reqObj) {
        whereObj = this.request.reqObj;
      }
      whereObj['status'] = { $in: [0, 1] };
      this.Modal
        .find(whereObj).then((data) => {
          resolve(data);
        }).catch((err) => {
          reject(err);
        });
    });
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
      this.Modal.aggregate(whereObj).exec((err, data) => {
        if (err) {
          reject(err);
        } else {
          resolve(data);
        }
      });
    });
  }
  /**
   * Calculate Age
   */
  calculateAge(birthdate) {
    const today = new Date();
    const birthday = new Date(birthdate);
    let age = today.getFullYear() - birthday.getFullYear();
    const m = today.getMonth() - birthday.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthday.getDate())) {
      age--;
    }
    return age;
  }
  /**
  * updateLanageTranslation function
  */
  async getTranslatedData(translations) {
    let locale = 'en';
    let translation = '';
    if (typeof global.headers == "string") {
      locale = global.headers;
    }
    if (translations) {
      if (!Array.isArray(translations)) {
        translations = JSON.parse(translations);
      }
      const languageTranslation = translations;
      if (Array.isArray(languageTranslation)) {
        languageTranslation.map(element => {
          if (element.locale == 'en') {
            translation = element.title ? element.title : element.name;
          }
          if (element.locale == locale) {
            translation = element.title ? element.title : element.name;
          }
        });
      }
    }
    return translation;
  }
  async sendpushnotification(userId, messageId, contact) {
    const udidTokenList = await UserUdid.findAll({ where: { userId: userId } });
    const user = await User.findOne({ where: { id: userId } });
    let subject = '';
    let message = '';
    let customerFirstName = '';
    let customerLastName = '';
    let updateBadge = 0;
    let updateUnreadMessage = 0;
    let userBadge = user.badge;
    if (contact) {
      customerFirstName = contact.firstname.toUpperCase();
      customerLastName = contact.lastname.toUpperCase();
    }
    if (messageId == 'invite') {
      updateBadge = 1;
      userBadge = userBadge + 1;
    }
    if (messageId == 'create_action') {
      updateBadge = 1;
      userBadge = userBadge + 1;
    }


    if (messageId != '') {
      if (updateBadge == 1) {
        User.update({ badge: userBadge }, { where: { id: userId } });
      }
      userBadge = userBadge + updateUnreadMessage;
      const promise = udidTokenList.map(async (result) => {
        const userLanguage = result.language != '' ? result.language : user.language;
        if (messageId == 'invite') {
          if (userLanguage == 'de') {
            message = customerFirstName + ' hat dir eine Kontaktanfrage gesendet';
            subject = 'Neue Kontaktanfrage';
          } else if (userLanguage == 'it') {
            message = customerFirstName + ' ti ha inviato una richiesta di contatto';
            subject = 'Nuova richiesta di contatto';
          } else {
            message = customerFirstName + ' has sent you a contact request';
            subject = 'New contact request';
          }
        }
        if (messageId == 'accept_invite') {
          if (userLanguage == 'de') {
            message = customerFirstName + ' hat deine Kontaktanfrage angenommen';
            subject = 'Neuer Kontakt hinzugefügt';
          } else if (userLanguage == 'it') {
            message = customerFirstName + ' ha accettato la tua richiesta di contatto';
            subject = 'Aggiunto nuovo contatto';
          } else {
            message = customerFirstName + ' has accepted your contact request';
            subject = 'New contact added';
          }
        }
        if (messageId == 'create_action') {
          if (userLanguage == 'de') {
            message = customerFirstName + ' hat Ihnen eine neue Aktionsanfrage gesendet';
            subject = 'Neue Aktionsanforderung';
          } else if (userLanguage == 'it') {
            message = customerFirstName + ' ti ha inviato una nuova richiesta di azione';
            subject = 'Nuova richiesta di azione';
          } else {
            message = customerFirstName + ' has sent you a new action request';
            subject = 'New action request';
          }
        }

        if (messageId == 'chat_action') {
          subject = customerFirstName + ' ' + customerLastName;
          const chatData = contact.chat_data;
          if (chatData.type == 'text') {
            message = chatData.data.text;
          } else {
            if (userLanguage == 'de') {
              if (chatData.type == 'image') {
                message = "Hat dir ein Bild geschickt"
              } else {
                message = 'Hat eine Datei gesendet';
              }
            } else if (userLanguage == 'it') {
              if (chatData.type == 'image') {
                message = "Nuova imaggine";
              } else {
                message = 'Nuovo file';
              }
            } else {
              if (chatData.type == 'image') {
                message = 'Has sent an ' + chatData.type;
              } else {
                message = 'Has sent a file';
              }
            }
          }
        }

        let options;
        if (messageId == 'create_action') {
          let bodyJson = JSON.stringify({ to: result.token, notification: { title: subject, body: message, badge: userBadge, sound: "default" }, data: { type: "action_request", actionId: contact.actionId, title: subject, body: message, badge: userBadge, sound: "default" } });
          if (result.os == 'android') {
            bodyJson = JSON.stringify({ to: result.token, data: { type: "action_request", actionId: contact.actionId, title: subject, body: message, badge: userBadge, sound: "default" } });
          }
          options = {
            method: 'POST',
            url: 'https://fcm.googleapis.com/fcm/send',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': 'key=AAAAsyJWMX4:APA91bHDTcKldzjNVVmrO55yVLbMhHZSDhV63e5xQqVw6C3Mz_2WKsAasiA0OHmhQVdwM713HiiPn1FjtpGpnZcicacaylFlh6IP9owgMQQfPYRSjtqUOYXgB8SRNzJhcF-1O-Yj-fNA',
            },
            body: bodyJson,
          };
        } else {
          let bodyJson = JSON.stringify({ to: result.token, notification: { title: subject, body: message, badge: userBadge, sound: "default" }, data: { type: (messageId == 'chat_action' ? "chat_action" : "friend_request"), userId: (messageId == 'chat_action' ? contact.chat_user_id : contact.id), title: subject, body: message, badge: userBadge, sound: "default", name: subject } })
          if (result.os == 'android') {
            bodyJson = JSON.stringify({ to: result.token, data: { type: (messageId == 'chat_action' ? "chat_action" : "friend_request"), userId: (messageId == 'chat_action' ? contact.chat_user_id : contact.id), title: subject, body: message, badge: userBadge, sound: "default", name: subject } })
          }
          options = {
            method: 'POST',
            url: 'https://fcm.googleapis.com/fcm/send',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': 'key=AAAAsyJWMX4:APA91bHDTcKldzjNVVmrO55yVLbMhHZSDhV63e5xQqVw6C3Mz_2WKsAasiA0OHmhQVdwM713HiiPn1FjtpGpnZcicacaylFlh6IP9owgMQQfPYRSjtqUOYXgB8SRNzJhcF-1O-Yj-fNA',
            },
            body: bodyJson
          };
        }
        request(options);
      });
      await Promise.all(promise);
    }
    return true;
  }

  async sendsinglepushnotification(userId, contact, arrMessage, arrSubject, actionType) {
    const udidTokenList = await UserUdid.findAll({ where: { userId: userId } });
    const user = await User.findOne({ where: { id: userId } });
    let updateUnreadMessage = 0;
    let userBadge = user.badge;
    if (unreadMessageCount.data) {
      updateUnreadMessage = unreadMessageCount.data.meta.pagination.total;
    }
    userBadge = userBadge + updateUnreadMessage;
    const promise = udidTokenList.map(async (result) => {
      const userLanguage = result.language != '' ? result.language : user.language;
      let languageId = 0;
      if (userLanguage == 'it') {
        languageId = 1;
      } else if (userLanguage == 'de') {
        languageId = 2;
      }
      const message = arrMessage[languageId];
      const subject = arrSubject[languageId];
      let options;
      let bodyJson;
      if (actionType == 'action_reminder') {
        bodyJson = JSON.stringify({ to: result.token, notification: { title: subject, body: message, badge: userBadge, sound: "default" }, data: { type: "action_reminder", categoryId: contact.id, title: subject, body: message, badge: userBadge, sound: "default", name: subject } })
        if (result.os == 'android') {
          bodyJson = JSON.stringify({ to: result.token, data: { type: "action_reminder", categoryId: contact.id, title: subject, body: message, badge: userBadge, sound: "default", name: subject } })
        }
      } else {
        bodyJson = JSON.stringify({ to: result.token, notification: { title: subject, body: message, badge: userBadge, sound: "default" }, data: { type: "friend_request", userId: contact.id, title: subject, body: message, badge: userBadge, sound: "default", name: subject } })
        if (result.os == 'android') {
          bodyJson = JSON.stringify({ to: result.token, data: { type: "friend_request", userId: contact.id, title: subject, body: message, badge: userBadge, sound: "default", name: subject } })
        }
      }

      options = {
        method: 'POST',
        url: 'https://fcm.googleapis.com/fcm/send',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'key=AAAAsyJWMX4:APA91bHDTcKldzjNVVmrO55yVLbMhHZSDhV63e5xQqVw6C3Mz_2WKsAasiA0OHmhQVdwM713HiiPn1FjtpGpnZcicacaylFlh6IP9owgMQQfPYRSjtqUOYXgB8SRNzJhcF-1O-Yj-fNA',
        },
        body: bodyJson
      };
      request(options);
    });
    await Promise.all(promise);
    return true;
  }

  async sendrequestcometchat(action, udata) {
    if (action == 'create') {
      const options = {
        method: 'POST',
        url: 'https://api-eu.cometchat.io/v2.0/users',
        headers: {
          'Content-Type': 'application/json',
          'appId': '22665e411ae4691',
          'apiKey': '8f1442b76f525080e1627274baad8367715b1357',
        },
        body: JSON.stringify({ uid: udata.uid, name: udata.name }),
      };
      request(options);
    }
    if (action == 'delete') {
      const options = {
        method: 'DELETE',
        url: 'https://api-eu.cometchat.io/v2.0/users/' + udata.uid,
        headers: {
          'Content-Type': 'application/json',
          'appId': '22665e411ae4691',
          'apiKey': '8f1442b76f525080e1627274baad8367715b1357',
        },
        body: JSON.stringify({ permanent: true }),
      };
      request(options);
    }

    if (action == 'clear_conversation') {
      const options = {
        method: 'DELETE',
        url: 'https://api-eu.cometchat.io/v2.0/conversations/' + udata.uid,
        headers: {
          'Content-Type': 'application/json',
          'appId': '22665e411ae4691',
          'apiKey': '8f1442b76f525080e1627274baad8367715b1357',
        },
        body: JSON.stringify({ permanent: true }),
      };
      request(options);
    }

    if (action == 'update') {
      const data = {};
      if (udata.name) {
        data.name = udata.name;
      }
      if (udata.avatar) {
        data.avatar = udata.avatar;
      }
      const options = {
        method: 'PUT',
        url: 'https://api-eu.cometchat.io/v2.0/users/' + udata.uid,
        headers: {
          'Content-Type': 'application/json',
          'appId': '22665e411ae4691',
          'apiKey': '8f1442b76f525080e1627274baad8367715b1357',
        },
        body: JSON.stringify(data),
      };
      request(options);
    }
    return true;
  }

  async sendEmail(attributes) {
    console.log(attributes);
    console.log(JSON.stringify(attributes));
    const options = {
      method: 'POST',
      url: 'https://api.encharge.io/v1/emails/send?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhY2NvdW50SWQiOjEyNzI5LCJuYW1lIjoiYmFzZSJ9.32qvMGipM1GrcjgD0JLWDNY42pFquy6rztyp2vDkOzs',
      headers: {
        'Content-Type': 'application/json',
        'X-Encharge-Token': 'N3ZS7Ruq164LWXdErT2rsp71u',
      },
      body: JSON.stringify(attributes),
    };
    request(options, function (error, response, body) {
      console.error('error:', error); // Print the error if one occurred
      console.log('statusCode:', response && response.statusCode); // Print the response status code if a response was received
      console.log('body:', body); // Print the HTML for the Google homepage.
    });
  }

  decrypt(cipher) {
    const key = CryptoJS.enc.Utf8.parse(this.key);
    const iv1 = CryptoJS.enc.Utf8.parse(this.iv);
    const plainText = CryptoJS.AES.decrypt(cipher, key, {
      iv: iv1,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7
    });
    return plainText.toString(CryptoJS.enc.Utf8);
  }

  encrypt(cipher) {
    const key = CryptoJS.enc.Utf8.parse(this.key);
    // const iv1 = CryptoJS.enc.Utf8.parse(this.iv);
    // const plainText = CryptoJS.AES.encrypt(cipher, key, {
    //   iv: iv1,
    //   mode: CryptoJS.mode.CBC,
    //   padding: CryptoJS.pad.Pkcs7
    // });
    const plainText = CryptoJS.HmacMD5(cipher, key);
    return plainText.toString();
  }
}
