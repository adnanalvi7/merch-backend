import {sequelizeCon} from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';

const CmspageSchema = sequelizeCon.define('cmspages', {
  name:{
    type: DataTypes.STRING,
    trim: true,
  },
  description:{
    type: DataTypes.STRING,
    trim: true,
  },  
  status:{
    type: DataTypes.INTEGER,
    default: 1,
  },
  translations: {
    type: DataTypes.TEXT    
  },
}, {
  timestamps: true,
});

CmspageSchema['getSearchoOnFiled'] = () => {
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

export const Cmspage = CmspageSchema;

