/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';

const MerchantUserDetailsSchema = sequelizeCon.define('merchant_user_details', {
  merchantUserId: {
    type: DataTypes.UUID,
    trim: true,
    field: 'user_id'
  },
  description: {
    type: DataTypes.STRING,
    trim: true,
  },
  address: {
    type: DataTypes.STRING,
    trim: true,
  },
  job_title: {
    type: DataTypes.STRING,
    trim: true,
  },
  hiring_date: {
    type: DataTypes.STRING,
    trim: true,
  },
  job_description: {
    type: DataTypes.STRING,
    trim: true,
  },
  commission_parcentage: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  status: {
    type: DataTypes.INTEGER,
    default: 1
  },
  merchant_id: {
    type: DataTypes.INTEGER,
    default: null
  },
  manual_inc_id: {
    type: DataTypes.INTEGER,
    default: null
  }
}, {
  timestamps: true,
  paranoid: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at'
});

MerchantUserDetailsSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'userId',
    'type': 'string',
  }
  ];
  return fieldArr;
};
export const MerchantUserDetails = MerchantUserDetailsSchema;


