const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  // host: 'email-smtp.eu-west-1.amazonaws.com',
  secure: false,
  port: 587,
  tls: {
    rejectUnauthorized: false,
  },
  auth: {
    user: 'va.syntax@gmail.com',
    pass: 'zneibozenbetnsck',
    // user: 'AKIAW6F5JK6QE4CUQVVB',
    // pass: 'BHmCLGD1INYK1JBPVHU/gpec9ut7FwJLu+SdB1vUqKIQ'
  },
  debug: true,
});

const sendEmail = (from, to, subject, html, attachments) => {
  const mailOptions = {
    from,
    to,
    subject,
    html,
    attachments,
  };

  return transporter.sendMail(mailOptions);
};

module.exports = {
  sendEmail,
  transporter,
};
