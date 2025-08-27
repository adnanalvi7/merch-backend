import {sequelizeCon} from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';

const PermissionSchema = sequelizeCon.define('permissions', {
  name: {
    type: DataTypes.STRING,
  },
  slug: {
    type: DataTypes.STRING,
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

/**
 *  Aggregation Function
  * @param  {object} obj
  * @return  {object} Array
  */

PermissionSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
      'field': 'name',
      'type': 'string',
    }
  ];
  return fieldArr;
};


/*PermissionSchema.statics.aggregateFunc = (obj) => {
  const fieldArr = [
    {'field': 'name', 'type': 'string'},
  ];
  return common.prototype.createSearchPaginationArr(obj, fieldArr);
};*/

// (async () => {
//   await sequelizeCon.sync().then(result => {
//     //console.log(result);
//     }).catch(err => {
//         console.log(err);
//     });
//   // Code here
// })();


export const Permission = PermissionSchema;
