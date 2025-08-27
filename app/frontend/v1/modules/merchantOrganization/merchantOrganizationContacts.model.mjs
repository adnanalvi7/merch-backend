/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
const MerchantOrganizationContactsSchema = sequelizeCon.define('merchant_organization_contacts', {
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

MerchantOrganizationContactsSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'street_name',
    'type': 'string',
  }];
  return fieldArr;
};

export const MerchantOrganizationContacts = MerchantOrganizationContactsSchema;
