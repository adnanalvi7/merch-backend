/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';

const MerchantRolePermissionSchema = sequelizeCon.define('merchant_roles_permissions', {
  merchantRoleId: {
    type: DataTypes.UUID,
    trim: true,
    field:'role_id'
  },
  merchantPermissionId: {
    type: DataTypes.INTEGER,
    trim: true,
    field:'permission_id'
  },
}, {
  timestamps: true,
  paranoid: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at'
});

MerchantRolePermissionSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'roleId',
    'type': 'string',
  },{
    'field': 'permissionId',
    'type': 'string',
  }
  ];
  return fieldArr;
};
export const MerchantRolePermission = MerchantRolePermissionSchema;
