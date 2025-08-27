/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
import { PhoneCode } from '../phoneCode/phonecode.model.mjs';

const MerchantCurrencySchema = sequelizeCon.define('merchant_currencies', {
  merchantId: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  currencyId: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  convertCurrencyId: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  currency: {
    type: DataTypes.STRING,
    trim: true,
  },
  conversion: {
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

MerchantCurrencySchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'currencyId',
    'type': 'string',
  }
  ];
  return fieldArr;
};
export const MerchantCurrency = MerchantCurrencySchema;

