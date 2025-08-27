/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
import { TimeZone } from '../timeZone/timezone.model.mjs';
import { Country } from '../country/country.model.mjs';

const MerchantDetailsSchema = sequelizeCon.define('merchant_details', {
  merchantId: {
    type: DataTypes.INTEGER,
    trim: true
  },
  domain_name: {
    type: DataTypes.STRING,
    trim: true,
  },
  country_id: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  countryId: {
    type: DataTypes.INTEGER,
    trim: true,
    field: 'country_id',
  },
  state_id: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  currency_id: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  sale_tax: {
    type: DataTypes.STRING,
    trim: true,
  },
  address_formate: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  starting_day: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  phone_number_formate: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  timezoneId: {
    type: DataTypes.INTEGER,
    trim: true,
    field:'timezone_id',
  },
  business_email: {
    type: DataTypes.STRING,
    trim: true,
  },
  superadmin_email: {
    type: DataTypes.STRING,
    trim: true,
  },
  billing_address: {
    type: DataTypes.STRING,
    trim: true,
  },
  mailing_address: {
    type: DataTypes.STRING,
    trim: true,
  },
  summary: {
    type: DataTypes.STRING,
    trim: true,
  },
  quote_prefix: {
    type: DataTypes.STRING,
    trim: true,
  },
  quote_number: {
    type: DataTypes.STRING,
    trim: true,
  },
  quote_current_number: {
    type: DataTypes.STRING,
    trim: true,
  },
  invoice_prefix: {
    type: DataTypes.STRING,
    trim: true,
  },
  invoice_number: {
    type: DataTypes.STRING,
    trim: true,
  },
  invoice_current_number: {
    type: DataTypes.STRING,
    trim: true,
  },
  quotes_per_month: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  contacts_per_month: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  users_per_month: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  team_size: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  created_by: {
    type: DataTypes.INTEGER,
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

MerchantDetailsSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'userId',
    'type': 'string',
  }
  ];
  return fieldArr;
};
export const MerchantDetails = MerchantDetailsSchema;
MerchantDetails.belongsTo(TimeZone);
MerchantDetails.belongsTo(Country);


