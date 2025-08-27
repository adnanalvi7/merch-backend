/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';


const MerchantUserPermissionsSchema = sequelizeCon.define('merchant_users_permissions', {
  merchantUserId: {
    type: DataTypes.UUID,
    trim: true,
    field: 'user_id'
  },
  merchantPermissionId: {
    type: DataTypes.INTEGER,
    trim: true,
    field: 'permission_id'
  },
}, {
  timestamps: true,
  paranoid: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at'
});

// MerchantUserPermissionsSchema.removeAttribute('id');

MerchantUserPermissionsSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'merchantUserId',
    'type': 'string',
  }, {
    'field': 'permissionId',
    'type': 'string',
  }
  ];
  return fieldArr;
};
export const MerchantUserPermissions = MerchantUserPermissionsSchema;

