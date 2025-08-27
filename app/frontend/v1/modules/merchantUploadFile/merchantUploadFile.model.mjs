/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';

const MerchantUploadFileSchema = sequelizeCon.define('merchant_upload_files', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    allowNull: false,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: true
  },
  merchantId: {
    type: DataTypes.STRING,
    field: 'merchantId',
    trim: true
  },
  status: {
    type: DataTypes.STRING,
    defaultValue: 'pending',
    trim: true
  },
  file_link: {
    type: DataTypes.TEXT,
    trim: true,
    allowNull: true
  },
  selected_column: {
    type: DataTypes.TEXT,
    trim: true,
    allowNull: true
  },
  confirm: {
    type: DataTypes.STRING,
    trim: true,
    allowNull: true
  },
  tag: {
    type: DataTypes.STRING,
    trim: true,
    allowNull: true
  },
  action: {
    type: DataTypes.STRING,
    trim: true,
    allowNull: true
  },
  duplicate_email: {
    type: DataTypes.TEXT,
    trim: true,
    allowNull: true
  },
  module_name: {
    type: DataTypes.STRING,
    trim: true,
    allowNull: true
  },
  merchant_user_id: {
    type: DataTypes.STRING,
    field: 'merchant_user_id',
    trim: true,
    allowNull: true
  },
}, {
  timestamps: true,
  paranoid: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at'
});

export const MerchantUploadFile = MerchantUploadFileSchema;
