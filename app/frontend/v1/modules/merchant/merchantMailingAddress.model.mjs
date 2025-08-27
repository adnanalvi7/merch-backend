/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
import { Country } from '../country/country.model.mjs';
import { State } from '../state/state.model.mjs';
const MerchantMailingAddressSchema = sequelizeCon.define('merchant_mailing_addresses', {
  merchantId: {
    type: DataTypes.INTEGER,
    trim: true,
    field: "merchant_id"
  },
  country: {
    type: DataTypes.STRING,
    trim: true,
  },
  city: {
    type: DataTypes.STRING,
    trim: true,
  },
  formattedAddress: {
    type: DataTypes.STRING,
    trim: true,
  },
  state: {
    type: DataTypes.STRING,
    trim: true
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
  interior_number: {
    type: DataTypes.STRING,
    trim: true,
  },
  status: {
    type: DataTypes.INTEGER,
    default: 1
  },
  default_address: {
    type: DataTypes.INTEGER,
    default: 0
  },
  additional_add_show: {
    type: DataTypes.INTEGER,
    default: 0
  },
  title: {
    type: DataTypes.TEXT,
    trim: true,
  },
}, {
  timestamps: true,
  paranoid: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at'
});
MerchantMailingAddressSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'name',
    'type': 'string',
  }
  ];
  return fieldArr;
};
export const MerchantMailingAddress = MerchantMailingAddressSchema;



