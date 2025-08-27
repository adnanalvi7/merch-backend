/* eslint-disable no-invalid-this */
import {MessageModule} from '../../common/utilities/commonErrMessage.mjs';
import common from '../../common/services/common.mjs';
import {sequelizeCon} from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';

// Create Schema
const MenuSchema = sequelizeCon.define('menu',{
  title: {
    type: DataTypes.STRING,
    required: [true, MessageModule.required('REQUIRED', 'COMMON', 'name')],
  },
  translate: {
    type: DataTypes.STRING,
  },
  icon: {
    type: DataTypes.STRING,
  },
  slug: {
    type: DataTypes.STRING,
  },
  order: {
    type: DataTypes.INTEGER,
  },
  page: {
    type: DataTypes.STRING,
  },
  moduleId: {
    type: DataTypes.STRING,
  },
  parent: {
    type: DataTypes.STRING,
  },
  extralink: {
    type: DataTypes.STRING,
  },
  class: {
    type: DataTypes.STRING,
  },
  child: {
    type: DataTypes.BOOLEAN,
  },
  status: {
    type: DataTypes.INTEGER,
    default: 1,
  }  
}, {
  timestamps: true,
    paranoid: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    deletedAt: 'deleted_at'
});

MenuSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
      'field': 'title',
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

export const Menu = MenuSchema;
