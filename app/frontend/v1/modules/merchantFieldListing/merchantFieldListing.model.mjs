/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';

const MerchantFieldListingSchema = sequelizeCon.define('merchant_field_listing_defaults', {
  merchantId: {
    type: DataTypes.INTEGER,
    trim: true,
    field: "merchant_id"
  },
  userId: {
    type: DataTypes.INTEGER,
    trim: true,
    field: "user_id"
  },
  field: {
    type: DataTypes.STRING,
    trim: true
  },
  field_sequence: {
    type: DataTypes.STRING,
    trim: true
  },
  module: {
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

MerchantFieldListingSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'name',
    'type': 'string',
  }
  ];
  return fieldArr;
};

export const MerchantFieldListing = MerchantFieldListingSchema;
