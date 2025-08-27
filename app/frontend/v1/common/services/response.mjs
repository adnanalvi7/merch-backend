import { MessageModule } from '../utilities/commonErrMessage.mjs';
import { AppConstant } from '../utilities/app.constants.mjs';
import { MerchantDetails } from '../../modules/merchant/merchantDetails.model.mjs';
import js2xmlparser from 'js2xmlparser';
/**
 * Set API success response using this method
 * @param  {object} req
 * @param  {object} res
 * @param  {object} data
 */
export async function respSuccess(req, res, data,language, reminders = [], extra = []) {
  let merchantSettings = {};
  if(req.body.merchant_id) {    
    const merchantDetails = await MerchantDetails.findOne({where: {merchantId: req.body.merchant_id}});
    merchantSettings.address_format = merchantDetails.address_formate;    
    merchantSettings.phone_number_formate = merchantDetails.phone_number_format;    
  }

  let str = JSON.stringify(data);
  str = str.replace('__v', '_v');
  data = JSON.parse(str);
  let respObj = null;
  let totalItems = (req.totalcount) ? req.totalcount : (data == null ? 0 : data.length);
  if (req.method == 'GET') {
    // data return null then this condition work
    // respObj = data == null ? [] : data;
    respObj = {
      'data': data == null ? [] : data,
      'user_language':language == null? 'en':language,
      // (req.totalcountflag) ? req.totalcount : data.length,
      'totalCount':
        (req.totalcount) ? req.totalcount : (data == null ? 0 : data.length),
      'totalCount':
        (req.totalcount) ? req.totalcount : (data == null ? 0 : data.length),
      'currentPage': req.body.page ? + req.body.page : 0,
      'totalPages': Math.ceil(totalItems / req.body.limit),
      'status': 1,
      'status_code': MessageModule.status.ok,
      'message': MessageModule.required('SUCCESS', 'COMMON', '', ''),
      'setting': merchantSettings,
      'reminders': reminders,
      'create': extra?.create,
      'sortedDate' : extra?.sortedDate
    };
  } else {
    // respObj = data;
    let pageDetail1 = '';
    if(totalItems >= req.body.limit){
      pageDetail1 = `Showing ${(req.body?.page || 0) * req.body.limit} / ${data.allUserListCount} results`;
    }else{
      pageDetail1 = `Showing ${totalItems} / ${data.allUserListCount} results`;
    }
    respObj = {
      // (req.totalcountflag) ? req.totalcount : data.length,
      'totalCount':
        (req.totalcount) ? req.totalcount : (data == null ? 0 : data.length),
      'status': 1,
      'currentPage': req.body.page ? + req.body.page : 0,
      'totalPages': Math.ceil(totalItems / req.body.limit),
      'pageDetail': `${((req.body?.page - 1) * req.body.limit) || 1} - ${(req.body?.page || 0) * req.body.limit} of ${totalItems}`,
      'pageDetail1': `Showing ${(req.body?.page || 0) * req.body.limit} / ${totalItems} results`,
      'status_code': MessageModule.status.ok,
      'message': MessageModule.required('SUCCESS', 'COMMON', '', ''),
      'data': data,
      'setting': merchantSettings,
      'reminders': reminders,
      'create': extra?.create,
      'user_language':language == null? 'en':language,
      'sortedDate' : extra?.sortedDate
    };
  }
  if (AppConstant.RESPONSETYPE == 'json') {
    res.status(respObj && respObj.status_code || 200).json(respObj);
  } else if (AppConstant.RESPONSETYPE == 'xml') {
    res.type('application/xml');
    try {
      res.status(respObj.status_code).send(js2xmlparser.parse('data', respObj));
    } catch (err) {
      console.log(err);
    }
  }
};
/**
 * Set API failure response using this method
 * @param  {object} req
 * @param  {object} res
 * @param  {object} err
 */
export function respError(req, res, err, extra = []) {
  const respObj = {
    'data': req.data ? req.data : {},
    'status': 0,
    'status_code': MessageModule.status.error,
    'message': err,
    'extra': extra
  };

  switch (err.name) {
    case 'ValidationError':
      let field;
      const messageObj = {};
      //const messageArr = [];
      let messageArr;
      for (field in err.errors) {
        if (err.errors[field]) {
          if (AppConstant.SETVALIDATIONKEY) {
            messageObj[err.errors[field].path] = err.errors[field].message;
          } else {
            // messageArr.push(err.errors[field].message);
            messageArr = err.errors[field].message;
          }
        }
      }
      respObj.status_code = MessageModule.status.ok;
      if (AppConstant.SETVALIDATIONKEY) {
        respObj.message = messageObj;
      } else {
        respObj.message = messageArr;
      }
      // respObj.message = MessageModule.required(respObj.message, 'COMMON', '', '');
      break;
    case 'MessageError':
      respObj.status_code = MessageModule.status.ok;
      respObj.message = err.message;
      break;
    case 'CastError':
      respObj.status_code = MessageModule.status.not_found;
      respObj.message = MessageModule.required('RECORDNOTFOUND', 'COMMON', '', '');
      break;
    case 'NotFoundError':
      respObj.status_code = MessageModule.status.not_found;
      respObj.message = '';
      break;
    case 'TokenExpiredError':
      respObj.status_code = MessageModule.status.unauthorized;
      respObj.message = MessageModule.required('NOTAUTHORISED', 'COMMON', '', '');
      break;
    case 'UnauthorizedError':
      respObj.status_code = MessageModule.status.unauthorized;
      respObj.message = MessageModule.required('NOTAUTHORISED', 'COMMON', '', '');
      break;
    case 'UserNotExistError':
      respObj.status_code = MessageModule.status.user_not_exist;
      respObj.message = MessageModule.required('USERNOTEXIST', 'COMMON', '', '');
      break;
    default:
      if (err.name) {
        respObj.message = MessageModule.required('SOMETHINGWENTWRONG', 'COMMON', '', '');     
      }
      break;
  }

  if (req.params.version) {
    if (AppConstant.RESPONSETYPE == 'json') {
      res.status(respObj.status_code).json(respObj);
    } else if (AppConstant.RESPONSETYPE == 'xml') {
      res.type('application/xml');
      res.status(respObj.status_code).send(js2xmlparser.parse('data', respObj));
    }
  } else {
    // res.redirect('/'+req.params.type+'/'+respObj.status_code);
    if (AppConstant.RESPONSETYPE == 'json') {
      res.status(respObj.status_code).json(respObj);
    } else if (AppConstant.RESPONSETYPE == 'xml') {
      res.type('application/xml');
      res.status(respObj.status_code).send(js2xmlparser.parse('data', respObj));
    }
  }
};
