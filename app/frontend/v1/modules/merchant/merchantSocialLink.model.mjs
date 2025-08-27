/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';

const MerchantSocialLinkSchema = sequelizeCon.define('merchant_social_links', {
  merchantId: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  icon: {
    type: DataTypes.STRING,
    trim: true,
  },
  name: {
    type: DataTypes.STRING,
    trim: true,
  },
  url: {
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

MerchantSocialLinkSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'name',
    'type': 'string',
  }
  ];
  return fieldArr;
};
export const MerchantSocialLink = MerchantSocialLinkSchema;
