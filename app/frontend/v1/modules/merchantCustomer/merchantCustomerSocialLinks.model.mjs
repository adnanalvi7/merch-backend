/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
const MerchantCustomerSocialLinksSchema = sequelizeCon.define('merchant_customer_social_links', {
  
    id: {
      type: DataTypes.UUID,
      trim: true,
      field: "id",
      defaultValue: DataTypes.UUIDV4,
      allowNull: false,
      primaryKey: true
    },
    
  merchantCustomerId: {
    type: DataTypes.UUID,
    trim: true,
    field: "customer_id"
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
  created_by: {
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

MerchantCustomerSocialLinksSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'street_name',
    'type': 'string',
  }];
  return fieldArr;
};

export const MerchantCustomerSocialLinks = MerchantCustomerSocialLinksSchema;
