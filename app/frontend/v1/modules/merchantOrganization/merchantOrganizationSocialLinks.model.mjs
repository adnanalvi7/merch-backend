/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
const MerchantOrganizationSocialLinksSchema = sequelizeCon.define('merchant_organization_social_links', {
  merchantOrganizationId: {
    type: DataTypes.INTEGER,
    trim: true,
    field: "organization_id"
  },
  icon: {
    type: DataTypes.TEXT,
    trim: true,
  },
  name: {
    type: DataTypes.STRING,
    trim: true,
    field: "name"
  },
  url: {
    type: DataTypes.TEXT,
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

MerchantOrganizationSocialLinksSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'street_name',
    'type': 'string',
  }];
  return fieldArr;
};

export const MerchantOrganizationSocialLinks = MerchantOrganizationSocialLinksSchema;
