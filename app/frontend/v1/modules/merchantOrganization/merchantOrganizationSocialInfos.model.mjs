/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
const MerchantOrganizationSocialInfosSchema = sequelizeCon.define('merchant_organization_social_infos', {
  merchantOrganizationId: {
    type: DataTypes.INTEGER,
    trim: true,
    field: "organization_id"
  },
  date: {
    type: DataTypes.DATE,
    trim: true,
  },
  title: {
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

MerchantOrganizationSocialInfosSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'street_name',
    'type': 'string',
  }];
  return fieldArr;
};

export const MerchantOrganizationSocialInfos = MerchantOrganizationSocialInfosSchema;
