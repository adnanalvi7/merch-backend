/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
import { Addon } from '../addon/addon.model.mjs';
import { Merchant } from './merchant.model.mjs';

const MerchantAddonsSchema = sequelizeCon.define('merchant_addons', {
  id: {
    type: DataTypes.INTEGER,
    trim: true,
    primaryKey: true
  },
  merchantId: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  addonId: {
    type: DataTypes.INTEGER,
    trim: true,
  },  
  quantity: {
    type: DataTypes.INTEGER,
    trim: true,
  }, 
  status: {
    type: DataTypes.INTEGER,
    default: 1
  },
  stripeSubscriptionId: {
    type: DataTypes.STRING,    
    trim: true,
    field: 'stripe_subscription_id'
  },
  stripe_subscription_data: {
    type: DataTypes.TEXT,
    trim: true,    
  },
}, {
  timestamps: true,
  paranoid: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at'
});

MerchantAddonsSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'userId',
    'type': 'string',
  }
  ];
  return fieldArr;
};

export const MerchantAddon = MerchantAddonsSchema;

MerchantAddon.belongsTo(Addon);
// MerchantAddon.BelongsTo(Merchant);
