/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
import { Country } from '../country/country.model.mjs';

const MerchantOrganizationMailingAddressSchema = sequelizeCon.define('merchant_organization_mailing_addresses', {
  merchantOrganizationId: {
    type: DataTypes.INTEGER,
    trim: true,
    field: "organization_id"
  },
  countryId: {
    type: DataTypes.INTEGER,
    trim: true,
    field: "country_id"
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
}, {
  timestamps: true,
  paranoid: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at'
});

MerchantOrganizationMailingAddressSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'street_name',
    'type': 'string',
  }];
  return fieldArr;
};

export const MerchantOrganizationMailingAddress = MerchantOrganizationMailingAddressSchema;
MerchantOrganizationMailingAddress.belongsTo(Country)
