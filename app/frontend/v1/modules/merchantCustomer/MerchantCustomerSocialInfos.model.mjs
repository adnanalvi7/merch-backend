/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
const MerchantCustomerSocialInfosSchema = sequelizeCon.define('merchant_customer_social_infos', {
  merchantCustomerId: {
    type: DataTypes.UUID,
    trim: true,
    field: "customer_id"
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
  created_by: {
    type: DataTypes.INTEGER,
    trim: true,
  }
}, {
  timestamps: true,
  paranoid: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at'
});
MerchantCustomerSocialInfosSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'street_name',
    'type': 'string',
  }];
  return fieldArr;
};

export const MerchantCustomerSocialInfos = MerchantCustomerSocialInfosSchema;
