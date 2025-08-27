if(process.env.NODE_ENV == "production"){
  var FRONTURL= 'https://osmosapp.com/';
}else if(process.env.NODE_ENV == "local"){
  var FRONTURL= 'http://localhost:4200/';
}else{
  var FRONTURL = 'https://dev-frontend.osmosapp.com/';
}

export const AppConstant = {

  SETVALIDATIONKEY: false,
  RESPONSETYPE: 'json',

  APPPORT: 3000,
  VERSION: ['v1'],
  SKIP: 0,
  LIMIT: 10,
  SORTFIELD: 'id',
  SORTORDER: 'asc',
  SOFTDELETE: true,
  BASEURL: 'https://backend.osmosapp.com/',
  AWSSIMPLEMAILSERVICE: false,
  
  FRONTURL: FRONTURL,

  S3IMAGEUPLOAD: true,
  S3CONTACTCSV:"upload_queu",
  S3CONTACTDOWNLOADCSV:"download_queu",


};
