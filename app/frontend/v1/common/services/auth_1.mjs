import jwt from 'express-jwt';
import {AppConstant} from '../../common/utilities/app.constants.mjs';
import UserGroupController from
  '../controllers/frontend/userGroup/userGroup.controller';
import {RightsController} from
  '../controllers/frontend/rights/rights.controller';
import * as ResponseModule from '../common/services/response.mjs';

const UserGroup = new UserGroupController();
const Rights = new RightsController();

export const getTokenFromHeaders = (req) => {
  const {headers: {authorization}} = req;
  if (authorization && authorization.split(' ')[0] === 'Bearer') {
    return authorization.split(' ')[1];
  } else {
    if (req.session.token) {
      return req.session.token;
    }
  }
  return null;
};

export const checkacl = (req, res, next) => {
  if (req.route.path.charAt(0) === '/') {
    req.route.path = req.route.path.substr(1);
  }
  if (req.payload) {
    const userTypeCode = req.payload.userTypeCode;
    if (userTypeCode == 1) {
      return next();
    } else {
      const reqArr = [
        {
          $match: {
            'typecode': userTypeCode,
          },
        },
        {
          $project:
          {
            'rights': 1,
          },
        },
      ];
      req.reqArr = reqArr;
      req.requestType = 'return';
      UserGroup.search(req, res).then((userGroupData) => {
        if (userGroupData && userGroupData[0]) {
          const rightsReqObj = {
            $and: [
              {
                _id: {
                  $in: userGroupData[0].rights,
                },
              },
              {
                $or: [
                  {'routes.admin': req.route.path},
                  {'routes.api': req.route.path},
                  {'routes.frontend': req.route.path},
                ],
              },
            ],
          };
          req.reqArr = rightsReqObj;
          Rights.search(req, res).then((rightsData) => {
            delete req.reqArr;
            delete req.requestType;
            if (rightsData.length === 0) {
              const customError = new Error('UnauthorizedError');
              customError.name = 'UnauthorizedError';
              ResponseModule.respError(req, res, customError);
            } else {
              return next();
            }
          }).catch((error) => {
            delete req.reqArr;
            delete req.requestType;
            const customError = new Error('UnauthorizedError');
            customError.name = 'UnauthorizedError';
            ResponseModule.respError(req, res, customError);
          });
        }
      }).catch((error) => {
        delete req.reqArr;
        delete req.requestType;
        return next();
      });
    }
  } else {
    delete req.reqArr;
    delete req.requestType;
    const customError = new Error('UnauthorizedError');
    customError.name = 'UnauthorizedError';
    ResponseModule.respError(req, res, customError);
  }
};


export const auth = {
  required: jwt({
    secret: process.env.JWTSECRETKEY,
    userProperty: 'payload',
    getToken: getTokenFromHeaders,
  }),
  optional: jwt({
    secret: process.env.JWTSECRETKEY,
    userProperty: 'payload',
    getToken: getTokenFromHeaders,
    credentialsRequired: false,
  }),
  acl: checkacl,
};

