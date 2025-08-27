/**
 *
 * FileName :: app.constants.mjs
 * Purpose :: All common constant defined here to use entire
 * project with all version.
 *
 */
export const AppConstant = {
  SETVALIDATIONKEY: true,
  RESPONSETYPE: 'json',
  APPPORT: 3001,
  VERSION: ['v1'],
  S3IMAGEUPLOAD: false,
  S3BLOGTMPURL: process.env.S3FRONTURL + '/' + process.env.S3BLOGTMPURL + '/',
  S3PROFILEBUCKETURL: process.env.S3FRONTURL + '/'
    + process.env.S3BUCKETPROFILE + '/',
  S3QUESTIONIMGURL: process.env.S3FRONTURL + '/'
    + process.env.S3QUESTIONIMG + '/',
  S3ANSWERIMGURL: process.env.S3FRONTURL + '/' + process.env.S3ANSWERIMG + '/',
  ROUTETYPES: ['admin', 'api', 'frontend'],
  SESSIONSECRET: 'session',
};
