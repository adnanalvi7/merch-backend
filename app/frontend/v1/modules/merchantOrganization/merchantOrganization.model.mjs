/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
import { merchantOrganizationEmails } from '../../modules/merchantOrganization/merchantOrganizationEmails.model.mjs';
import { MerchantOrganizationContacts } from '../../modules/merchantOrganization/merchantOrganizationContacts.model.mjs';
import { MerchantOrganizationMainAddress } from '../../modules/merchantOrganization/merchantOrganizationMainAddress.model.mjs';

const MerchantOrganizationSchema = sequelizeCon.define('merchant_organizations', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    allowNull: false,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING,
    trim: true,
  },
  legal_name: {
    type: DataTypes.STRING,
    allowNull: true,
    trim: true,
  },
  created_by: {
    type: DataTypes.STRING,
  },
  profile_photo: {
    type: DataTypes.STRING,
  }
}, {
  timestamps: true,
  paranoid: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at'
});

MerchantOrganizationSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'name',
    'type': 'string',
  }];
  return fieldArr;
};

MerchantOrganizationSchema.hasMany(merchantOrganizationEmails);
MerchantOrganizationSchema.hasMany(MerchantOrganizationContacts);
MerchantOrganizationSchema.hasMany(MerchantOrganizationMainAddress);

export const MerchantOrganization = MerchantOrganizationSchema;

