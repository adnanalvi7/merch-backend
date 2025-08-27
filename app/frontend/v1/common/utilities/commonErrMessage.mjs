import fs from 'fs';
import path from 'path';
export const MessageModule = {
  // 'message': {
  //   'invalid_token': 'Token is invalid',
  //   'record_not_found': 'Record not found!',
  //   'something_went_wrong': 'Something went wrong!',
  //   'success': 'success',
  //   'invalid_parameter': 'Invalid parameter passed!',
  //   'incorrect_password': 'Password incorrect',
  //   'admin_login_error': 'Sorry! Only Admin can login here.',
  //   'password_changed': 'Password Changed Successfully!',
  //   'password_not_match_record': 'Old Password does not match with our record!',
  //   'password_not_match': 'New Password and Confirm Password does not match!',
  //   'email_exist': 'Email is already exists',
  //   'not_authorised': 'Sorry! You are not authorised',
  //   'went_wrong': 'Something Went Wrong!',
  //   'invalid_character': '<Entity> cannot have character other than <extra>',
  //   'minimun_character': '<Entity> must have at least <extra> characters.',
  //   'maximum_character': '<Entity> cannot exceed more than <extra> characters.',
  //   'required': 'Please specify <Entity>',
  //   'check_blank_space': 'Please specify <Entity>',
  //   'invalid_email_address': '<Entity> should allow only '
  //   +'the special characters <extra> ',
  //   'invalid_email_format': 'Text entered doesn\'t seem to be a valid <Entity>',
  //   'invalid_phone': '<Entity> should allow only the '
  //   +'special characters <extra>',
  //   'invalid_character_password': '<Entity> contains Invalid Characters',
  //   'blank_space_password': '<Entity> contains Invalid Characters',
  //   'mismatch_password': 'Password and Confirmation Password should be same',
  //   'invalid_zip': '<Entity> should allow only the special characters <extra> and maximum character 6',
  //   'wrong_digit': '<Entity> should have <extra> digits only',
  //   'record_inserted': '<Entity> has been already exist',
  //   'added': '<Entity> has been added successfully',
  //   'updated': '<Entity> has been updated successfully',
  //   'deleted': '<Entity> has been deleted successfully',
  //   'retrived': '<Entity> has been retrived successfully',
  //   'isAlpha': '<Entity> should contain only alphabets',
  // },
  'status': {
    'ok': 200,
    'error': 500,
    'not_found': 404,
    'not_content': 204,
    'unauthorized': 401,
    'user_not_exist': 440
  },
  'required': function(msgKey, moduleName ,entity, extra) {
    let locale = 'en'
    if(typeof global.headers == "string"){
      /*let languageObj = JSON.parse(global.headers);
      locale = languageObj.locale;*/
      locale = global.headers;
    }

    this.message = {};

    // Language wise global object assign and used it.
    if(locale == 'en' && global.en_language_obj != undefined){
      this.message = JSON.parse(en_language_obj);
    }else if(locale == 'de'){
      this.message = JSON.parse(de_language_obj);
    }else if(locale == 'it'){
      this.message = JSON.parse(it_language_obj);
    }

    if(this.message && Object.keys(this.message).length > 0){
      // Use in Common module
      if(this.message[moduleName] != undefined && this.message[moduleName].MESSAGE.hasOwnProperty(msgKey)){
        return this.message.COMMON.MESSAGE[msgKey].replace('<Entity>', entity).replace('<extra>', extra);  
      }
      // Use in Perticular module 
      if(this.message.MODULE[moduleName] != undefined && this.message.MODULE[moduleName].hasOwnProperty(msgKey)){
        return this.message.MODULE[moduleName][msgKey].replace('<Entity>', entity).replace('<extra>', extra);  
      }
    }
    
  },
};
