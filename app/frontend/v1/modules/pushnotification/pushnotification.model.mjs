import {sequelizeCon} from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';

// Create Schema
const PushnotificationSchema = sequelizeCon.define('push_notifications', {
  subject: {
    type: DataTypes.STRING,
  },  
  status: {
    type: DataTypes.INTEGER,
    default: 1,
  },
  translations: {
    type: DataTypes.TEXT    
  },
  subject_translations: {
    type: DataTypes.TEXT    
  },  
  screen: {
    type: DataTypes.STRING,    
  },
},{
  timestamps: true,
});

PushnotificationSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
      'field': 'subject',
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


// /**
//  *  Aggregation Function
//   * @param  {object} object
//   * @return  {object} Array
//   */
export const Pushnotification = PushnotificationSchema;
