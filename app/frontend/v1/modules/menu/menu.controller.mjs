/* eslint-disable max-len */
'use strict';
import Common from '../../common/controllers/common.controller.mjs';
import {Menu} from './menu.model.mjs';
import {checktoken} from '../../common/services/auth.mjs';
/**
 * A class that can return the number 10
 */
export default class MenuController extends Common {
  /**
   *
   */
  constructor() {
    super(Menu);
    this.request;
    this.response;
    this.index = this.index.bind(this);
    //this.menuIndex = this.menuIndex.bind(this);
  }

  /**
   * Menu List
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  index(req, res) {
    return new Promise((resolve, reject) => {
      this.request = req;
      this.response = res;
      //if (this.request.body && this.request.body.menu =='sidemenu') {
      if (this.request.body && this.request.body.menu =='sidemenu') {
        checktoken(this.request, this.response, ()=>{
          if (req.payload && Object.keys(req.payload).length > 0 ) {
            this.request.requestType = 'return';
            super.index(this.request, this.response).then(async (data) => {
              delete this.request.requestType;
              if ( req.payload.usergroup &&
                Object.keys( req.payload.usergroup).length > 0 && req.payload.usergroup.permission && Object.keys(req.payload.usergroup.permission).length > 0 ) {
                //const permission = req.payload.permission[0];
                const permission = req.payload.usergroup.permission;                      
                const arr = [];
                for (let i = 0; i < data.length; i ++) {
                  var obj = {}
                  // obj = data[i].toJSON();
                  obj = data[i];
                  obj.submenu = '';                  
                  if (obj.parent == null && (!obj.hasOwnProperty('page') ||
                  obj.page == '')) {
                    arr.push(obj);
                  } else {                    
                    if (permission.hasOwnProperty(obj.slug)) {
                      const rightsArr = permission[obj.slug];
                      if (rightsArr && rightsArr.indexOf('view') != -1) {
                        arr.push(obj);
                      }
                    } else {
                      console.error(`This object is not defined in permission array : ${obj.slug}`);
                    }
                  }
                }
                const results = await this.menuRecursive(arr, 0, '', []);               
                this.returnData(req, res, resolve, reject, null, results);
              } else {
                this.returnData(req, res, resolve, reject, null, []);
              }
            });
          } else {
            const customError = new Error('ValidationError');
            customError.name = 'ValidationError';
            customError.errors = [{
              'field': 'Token',
              'path': 'Token',
              'message': 'Please do login. Token is not defined.',
            }];
            this.returnData(req, res, resolve, reject, customError, []);
          }
        });
      } else {
        this.request.requestType = 'return';
        super.index(this.request, this.response).then((results) => {
          delete this.request.requestType;
          this.returnData(req, res, resolve, reject, null, results);
        }).catch((err) => {
          delete this.request.requestType;
          this.returnData(req, res, resolve, reject, err, []);
        });
      }
    });
  }  
  /**
 * Menu Create
 * @param  {Array} t
 * @param  {string} c
 * @param  {string} name
 * @param  {Array} a
 * @return {Array} a
 */
  menuRecursive(t, c, name, a = []) {
    for (let i = 0; i < t.length; i++) {
      if (t[i].parent == c) {
        const children = this.menuRecursive(t, t[i].id, name);        
        if (children.length) {
          t[i].child = true;
          t[i].submenu = children;
          t[i].class= '';
        } else {
          t[i].submenu = [];
          t[i].class= '';
        }
        a.push(t[i]);
      }
    }    
    return a;
  }
}

