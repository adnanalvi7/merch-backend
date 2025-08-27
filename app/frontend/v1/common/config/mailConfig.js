const nodemailer = require('nodemailer');
const transporter = nodemailer.createTransport({
  // host: 'smtp.gmail.com',
  host: 'email-smtp.eu-west-1.amazonaws.com',
  secure: false,
  port: 587,
  tls: {
    rejectUnauthorized: false,
  },
  auth: {
    user: 'AKIAW6F5JK6QE4CUQVVB', 
    pass: 'BHmCLGD1INYK1JBPVHU/gpec9ut7FwJLu+SdB1vUqKIQ'
    // user: 'va.syntax@gmail.com',
    // pass: 'zneibozenbetnsck',
  },
  debug: true,
});
module.exports = {
  transporter: transporter,
};
