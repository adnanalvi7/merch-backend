/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
import { Currency } from '../currency/currency.model.mjs';

const MerchantDefaultCurrencySchema = sequelizeCon.define('merchant_default_currencies', {
  merchantId: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  currencyId: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  status: {
    type: DataTypes.INTEGER,
    default: 1
  },
  default_set: {
    type: DataTypes.BOOLEAN,
  }
}, {
  timestamps: true,
  paranoid: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at',
});

MerchantDefaultCurrencySchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'currencyId',
    'type': 'string',
  }
  ];
  return fieldArr;
};
export const MerchantDefaultCurrency = MerchantDefaultCurrencySchema;
MerchantDefaultCurrency.belongsTo(Currency);

