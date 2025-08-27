/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import {MessageModule} from '../../common/utilities/commonErrMessage.mjs';
import {sequelizeCon} from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';

const EmailTemplateSchema = sequelizeCon.define('email_templates', {
  body: {
    type: DataTypes.STRING,
    required: [true, MessageModule.required('REQUIRED', 'COMMON', 'body')],
    trim: true,   
  },
  subject: {
    type: DataTypes.STRING,
    required: [true, MessageModule.required('REQUIRED', 'COMMON', 'subject')],    
    trim: true,
  },  
  title: {
    type: DataTypes.STRING,
    required: [true, MessageModule.required('REQUIRED', 'COMMON', 'title')],    
    trim: true,
  },  
  language_id: {
    type: DataTypes.INTEGER,
    default: 1,
  },  
  status: {
    type: DataTypes.INTEGER,
    default: 1,
  }, 
}, {
    timestamps: true,
});

EmailTemplateSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
      'field': 'body',
      'type': 'string',
    }
  ];
  return fieldArr;
};

export const EmailTemplate = EmailTemplateSchema;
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