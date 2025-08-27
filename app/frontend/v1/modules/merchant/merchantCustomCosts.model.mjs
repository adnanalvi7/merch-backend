/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';

const MerchantCustomCostsSchema = sequelizeCon.define('merchant_custom_costs', {
  merchantId: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  costname: {
    type: DataTypes.STRING,
    trim: true,
  }, 
  system_variable: {
    type: DataTypes.STRING,
    trim: true,
  }, 
  operator: {
    type: DataTypes.STRING,
    trim: true,
  }, 
  value: {
    type: DataTypes.STRING,
    trim: true,
  }, 
  value_type: {
    type: DataTypes.STRING,
    trim: true,
  }, 
  cost: {
    type: DataTypes.STRING,
    trim: true,
  }, 
  else_cost: {
    type: DataTypes.STRING,
    trim: true,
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

MerchantCustomCostsSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'document',
    'type': 'string',
  }
  ];
  return fieldArr;
};

export const MerchantCustomCosts = MerchantCustomCostsSchema;
