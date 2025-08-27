/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
import { Country } from '../country/country.model.mjs';
const MerchantCustomerBillingAddressSchema = sequelizeCon.define('merchant_customer_billing_addresses', {
  merchantCustomerId: {
    type: DataTypes.UUID,
    trim: true,
    field: "customer_id"
  },
  countryId: {
    type: DataTypes.INTEGER,
    trim: true,
    field: 'country_id'
  },
  city_id: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  postal_code: {
    type: DataTypes.STRING,
    trim: true,
  },
  street_name: {
    type: DataTypes.STRING,
    trim: true,
  },
  house_number: {
    type: DataTypes.STRING,
    trim: true,
  },
  default_address: {
    type: DataTypes.INTEGER,
    default: 0
  },
  status: {
    type: DataTypes.INTEGER,
    default: 1
  },
  created_by: {
    type: DataTypes.INTEGER,
    trim: true,
  }
}, {
  timestamps: true,
  paranoid: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at'
});

MerchantCustomerBillingAddressSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'street_name',
    'type': 'string',
  }];
  return fieldArr;
};

export const MerchantCustomerBillingAddress = MerchantCustomerBillingAddressSchema;
MerchantCustomerBillingAddress.belongsTo(Country)