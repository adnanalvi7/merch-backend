/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
import { MerchantCustomer } from '../merchantCustomer/merchantCustomer.model.mjs';
import { Currency } from '../currency/currency.model.mjs';

const MerchantCustomerQuotesSchema = sequelizeCon.define('merchant_customer_quotes', {
  merchantCustomerId: {
    type: DataTypes.INTEGER,
    trim: true,
    field: 'customer_id',
  },
  merchantId: {
    type: DataTypes.INTEGER,
    trim: true,
    field: 'merchant_id',
  },
  name: {
    type: DataTypes.STRING,
    trim: true,
  },
  description: {
    type: DataTypes.STRING,
    trim: true,
  },
  amount: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  percentagePaid: {
    type: DataTypes.STRING,
    trim: true,
    field: "percentage_paid"
  },
  type: {
    type: DataTypes.STRING,
    trim: true,
  },
  quoteStatus: {
    type: DataTypes.STRING,
    trim: true,
    field: "quote_status"
  },
  action: {
    type: DataTypes.STRING,
    trim: true,
  },
  views: {
    type: DataTypes.STRING,
    trim: true,
  },
  invoiceDate: {
    type: DataTypes.STRING,
    trim: true,
    field: "invoice_date"
  },
  lastViewDate: {
    type: DataTypes.STRING,
    trim: true,
    field: "last_view_date"
  },
  paymentDueDdate: {
    type: DataTypes.STRING,
    trim: true,
    field: "payment_due_date"
  },
  salesId: {
    type: DataTypes.STRING,
    trim: true,
    field: "sales_id"
  },
  invoiceId: {
    type: DataTypes.STRING,
    trim: true,
    field: "invoice_id"
  },
  currencyId: {
    type: DataTypes.STRING,
    trim: true,
    field: "currency_id"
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

MerchantCustomerQuotesSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'name',
    'type': 'string',
  }
  ];
  return fieldArr;
};

export const MerchantCustomerQuotes = MerchantCustomerQuotesSchema;
MerchantCustomerQuotes.belongsTo(MerchantCustomer);
MerchantCustomerQuotes.belongsTo(Currency);
