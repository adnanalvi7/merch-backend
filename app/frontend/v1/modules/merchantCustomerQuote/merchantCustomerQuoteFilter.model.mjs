/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
import { MerchantCustomer } from '../merchantCustomer/merchantCustomer.model.mjs';
import { Currency } from '../currency/currency.model.mjs';

const MerchantCustomerQuoteFiltersSchema = sequelizeCon.define('merchant_customer_quotes_filters', {
  merchantId: {
    type: DataTypes.INTEGER,
    trim: true,
    field: "merchant_id"
  },
  filter: {
    type: DataTypes.Sequelize.JSON(),
    trim: true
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

MerchantCustomerQuoteFiltersSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'name',
    'type': 'string',
  }
  ];
  return fieldArr;
};

export const MerchantCustomerQuoteFilters = MerchantCustomerQuoteFiltersSchema;

