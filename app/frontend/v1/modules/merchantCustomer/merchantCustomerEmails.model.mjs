/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
const MerchantCustomerEmailsSchema = sequelizeCon.define('merchant_customer_emails', {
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
  email: {
    type: DataTypes.STRING,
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

MerchantCustomerEmailsSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'street_name',
    'type': 'string',
  }];
  return fieldArr;
};

export const MerchantCustomerEmails = MerchantCustomerEmailsSchema;
