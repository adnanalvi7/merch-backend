import {MessageModule} from '../../common/utilities/commonErrMessage.mjs';
import {sequelizeCon} from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';

const UserGroupSchema = sequelizeCon.define('merchant_app_usergroups', {
  name: {
    type: DataTypes.STRING,
    required: [true, MessageModule.required('REQUIRED', 'COMMON', 'name')],
  },
  permission: {
    type: DataTypes.TEXT,
  },
  status: {
    type: DataTypes.BOOLEAN,
    default: 1,
  }, 
}, {
  timestamps: true,
  paranoid: true,  
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at'
});


UserGroupSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
      'field': 'name',
      'type': 'string',
    }
  ];
  return fieldArr;
};


export const UserGroup = UserGroupSchema;

