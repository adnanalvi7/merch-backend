/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
import { Country } from '../country/country.model.mjs';
const MerchantCustomerContactsSchema = sequelizeCon.define('merchant_customer_contacts', {
  merchantCustomerId: {
    type: DataTypes.UUID,
    trim: true,
    field: "customer_id"
  },
  countryId: {
    type: DataTypes.INTEGER,
    trim: true,
    field: "countryId"
  },
  mobile_number: {
    type: DataTypes.STRING,
    trim: true,
  },
  name: {
    type: DataTypes.STRING,
    trim: true,
  },
  order: {
    type: DataTypes.INTEGER,
    trim: true,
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

MerchantCustomerContactsSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'street_name',
    'type': 'string',
  }];
  return fieldArr;
};

export const MerchantCustomerContacts = MerchantCustomerContactsSchema;
MerchantCustomerContacts.belongsTo(Country, {foreignKey: 'countryId'});
