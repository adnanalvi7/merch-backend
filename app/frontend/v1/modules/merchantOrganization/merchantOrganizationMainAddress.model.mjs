/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
import { Country } from '../country/country.model.mjs';

const MerchantOrganizationMainAddressSchema = sequelizeCon.define('merchant_organization_main_addresses', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    allowNull: false,
    primaryKey: true
  },
  merchantOrganizationId: {
    type: DataTypes.STRING,
    trim: true,
    field: "organization_id"
  },
  title: {
    type: DataTypes.TEXT,
    trim: true,
  },
  country: {
    type: DataTypes.STRING,
    trim: true,
    field: "country"
  },
  city: {
    type: DataTypes.STRING,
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
  interior_number: {
    type: DataTypes.STRING,
    trim: true,
  },
  state: {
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
  additional_add_show: {
    type: DataTypes.INTEGER,
    default: 0
  },
  status: {
    type: DataTypes.INTEGER,
    default: 1
  },
  formattedAddress: {
    type: DataTypes.STRING,
    trim: true
  }
}, {
  timestamps: true,
  paranoid: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at'
});

MerchantOrganizationMainAddressSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'street_name',
    'type': 'string',
  }];
  return fieldArr;
};

export const MerchantOrganizationMainAddress = MerchantOrganizationMainAddressSchema;

