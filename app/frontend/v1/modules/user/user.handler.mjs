/* eslint-disable require-jsdoc */
'use strict';
import common from '../../common/services/common.mjs';
import {User} from './user.model';
import UserGroupController from '../userGroup/userGroup.controller.mjs';
import bcrypt from 'bcryptjs';
import * as ResponseModule from '../../common/services/response.mjs';
import jwt from 'jsonwebtoken';
import {AppConstant} from '../../common/utilities/app.constants.mjs';
/**
 * A class that can return the number 10
 */
export default class UserHandler extends Common {
  constructor() {
    super(User);
    this.request;
    this.response;
    this.userGet = this.userGet.bind(this);
  }

  /**
   * Create User
   * @param  {object} req
   * @param  {object} res
   * @return  {object} Promise
   */
  userGet(callback) {
    return new Promise((resolve, reject) => {
      resolve(true);
    });
    callback(true);
  }
}
