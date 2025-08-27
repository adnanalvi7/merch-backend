/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
import { MerchantRolePermission } from './merchantRolePermission.model.mjs';
import { MerchantPermissions } from '../merchantPermission/merchantPermission.model.mjs';

const MerchantRoleSchema = sequelizeCon.define('merchant_roles', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    allowNull: false,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING,
    trim: true,
  },
  description: {
    type: DataTypes.STRING,
    trim: true,
  },
  image: {
    type: DataTypes.STRING,
    trim: true,
  },
  merchantId: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  sort_order: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  status: {
    type: DataTypes.INTEGER,
    trim: true,
    default: 1,
  },
}, {
  timestamps: true,
  paranoid: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at'
});

MerchantRoleSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'name',
    'type': 'string',
  }
  ];
  return fieldArr;
};
export const MerchantRole = MerchantRoleSchema;
MerchantRole.belongsToMany(MerchantPermissions, { through: MerchantRolePermission });
MerchantRole.hasMany(MerchantRolePermission);


