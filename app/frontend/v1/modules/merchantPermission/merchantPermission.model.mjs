/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
import { MerchantPermissionGroup } from './merchantPermissionGroup.model.mjs';

const MerchantPermissionsSchema = sequelizeCon.define('merchant_permissions', {
  name: {
    type: DataTypes.STRING,
    trim: true,
  },
  slug: {
    type: DataTypes.STRING,
    trim: true,
  }, 
  merchantPermissionGroupId: {
    type: DataTypes.STRING,
    trim: true,
    field:'permission_group_id'
  },
  status: {
    type: DataTypes.INTEGER,
    default: 1
  },
}, {
  timestamps: true,
  paranoid: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at'
});

MerchantPermissionsSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'userId',
    'type': 'string',
  }
  ];
  return fieldArr;
};
export const MerchantPermissions = MerchantPermissionsSchema;
MerchantPermissions.belongsTo(MerchantPermissionGroup);

