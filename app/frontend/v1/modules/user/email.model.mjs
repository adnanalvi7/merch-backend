/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import {MessageModule} from '../../common/utilities/commonErrMessage.mjs';
import {sequelizeCon} from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';

const EmailSchema = sequelizeCon.define('email_verification_code', {
  verification_code: {
    type: DataTypes.STRING,
    required: [true, MessageModule.required('REQUIRED', 'COMMON', 'verification_code')],
    trim: true,   
  },
  email: {
    type: DataTypes.STRING,
    required: [true, MessageModule.required('REQUIRED', 'COMMON', 'email')],    
    trim: true,
  },   
  status: {
    type: DataTypes.INTEGER,
    default: 1,
  }, 
}, {
    timestamps: true,
});

EmailSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
      'field': 'email',
      'type': 'string',
    }
  ];
  return fieldArr;
};

export const EmailOtp = EmailSchema;
/*
(async () => {
  await sequelizeCon.sync().then(result => {
    console.log(result);
    }).catch(err => {
        console.log(err);
    });
  // Code here
})();
*/