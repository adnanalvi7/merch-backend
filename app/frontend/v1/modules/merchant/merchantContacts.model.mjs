/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
import { Country } from '../country/country.model.mjs';

const MerchantContactSchema = sequelizeCon.define('merchant_contact_numbers', {
  merchantId: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  country_code: {
    type: DataTypes.STRING,
    trim: true,
  },
  countryId: {
    type: DataTypes.INTEGER,
    trim: true,
    field: 'country_code'
  },
  mobile_number: {
    type: DataTypes.STRING,
    trim: true,
  },
  name: {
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

MerchantContactSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'userId',
    'type': 'string',
  }
  ];
  return fieldArr;
};
export const MerchantContact = MerchantContactSchema;
MerchantContact.belongsTo(Country);




