/* eslint-disable no-invalid-this */
import {MessageModule} from '../../common/utilities/commonErrMessage.mjs';
import {sequelizeCon} from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';

// Create Schema
//const LanguagesSchema = new mongoose.Schema({
const LanguagesSchema = sequelizeCon.define('languages', {
  name: {
    type: DataTypes.STRING,
    uniqueItems: true,
    trim: true,
    required: [true, MessageModule.required('REQUIRED', 'COMMON', 'name')],
  },
  status: {
    type: DataTypes.INTEGER,
    default: 1,
  },
  locale: {
    type: DataTypes.STRING,
    trim: true,
  }
}, {
  timestamps: true,

});


LanguagesSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
      'field': 'name',
      'type': 'string',
    }
  ];
  return fieldArr;
};

// (async () => {
//   await sequelizeCon.sync().then(result => {
//     //console.log(result);
//     }).catch(err => {
//         console.log(err);
//     });
//   // Code here
// })();

export const Language = LanguagesSchema;

