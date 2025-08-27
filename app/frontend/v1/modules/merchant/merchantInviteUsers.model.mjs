/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
import { MerchantRole } from '../merchantRole/merchantRole.model.mjs';

const MerchantInviteUsersSchema = sequelizeCon.define('merchant_invite_users', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    allowNull: false,
    primaryKey: true
  },
  merchantId: {
    type: DataTypes.INTEGER,
    trim: true
  },
  fname: {
    type: DataTypes.STRING,
    trim: true,
  },
  user_language: {
    type: DataTypes.STRING,
    trim: true,
  },
  lname: {
    type: DataTypes.STRING,
    trim: true,
  },
  email: {
    type: DataTypes.STRING,
    trim: true,
  },
  roleId: {
    type: DataTypes.STRING,
    trim: true
  },
  merchantRoleId: {
    type: DataTypes.STRING,
    trim: true,
    field: 'roleId'
  },
  businessName: {
    type: DataTypes.STRING,
    trim: true,
    field: 'business_name'
  },
  coupon: {
    type: DataTypes.STRING,
    trim: true,
    field: 'coupon'
  },
  verificationToken: {
    type: DataTypes.STRING,
    trim: true,
    field: 'verification_token'
  },
  additionalData: {
    type: DataTypes.STRING,
    trim: true,
    field: 'additional_data'
  },
  status: {
    type: DataTypes.INTEGER,
    default: 1
  },
  referral: {
    type: DataTypes.STRING,
    trim: true
  },
  created_by: {
    type: DataTypes.INTEGER,
    default: 1
  }
}, {
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at'
});

MerchantInviteUsersSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'fname',
    'type': 'string',
  },{
    'field': 'lname',
    'type': 'string',
  }, {
    'field': 'email',
    'type': 'string',
  }, {
    'field': 'merchantId',
    'type': 'string',
  }
  ];
  return fieldArr;
};
export const MerchantInviteUsers = MerchantInviteUsersSchema;
MerchantInviteUsers.belongsTo(MerchantRole);


