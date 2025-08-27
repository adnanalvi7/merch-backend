/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
import { MerchantUserDetails } from './merchantUserDetails.model.mjs';
import { MerchantUserContact } from './merchantUserContactNumber.model.mjs';
import { UserGroup } from '../userGroup/userGroup.model.mjs';
import { Language } from '../language/language.model.mjs';
import { MerchantUserPermissions } from './merchantUserPermissions.model.mjs';
import { MerchantPermissions } from '../merchantPermission/merchantPermission.model.mjs';
import { MerchantUserMainAddress } from './merchantUserMainAddress.model.mjs';


const MerchantUserSchema = sequelizeCon.define('merchant_users', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    allowNull: false,
    primaryKey: true
  },
  username: {
    type: DataTypes.STRING,
    required: [true, MessageModule.required('REQUIRED', 'COMMON', 'username')],
    trim: true,
    unique: true,
  },
  merchantUserRelationMerchantUserId : {
    type: DataTypes.UUID,
    field: 'id'
  },
  roleId: {
    type: DataTypes.STRING,
    trim: true,
    field: 'role_id'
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
    unique: true,
  },
  password: {
    type: DataTypes.STRING,
    trim: true,
  },
  resetPassword: {
    type: DataTypes.STRING,
    trim: true,
    field: 'reset_password'
  },
  profile_pic: {
    type: DataTypes.STRING,
    trim: true,
  },
  superadmin: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  // onboarding: {
  //   type: DataTypes.INTEGER,
  //   trim: true,
  //   default: 0
  // },
  status: {
    type: DataTypes.INTEGER,
    default: 1
  },
  deactiveDate: {
    type: DataTypes.STRING,
    default: 1
  },
  languageId: {
    type: DataTypes.INTEGER,
    default: 1,
    field: 'language_id'
  },
  merchant_id: {
    type: DataTypes.INTEGER,
    default: null,
    field: 'merchant_id'
  },
  merchantAppUsergroupId: {
    type: DataTypes.INTEGER,
    field: 'user_group_id'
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
  referral: {
    type: DataTypes.STRING,
    trim: true
  },
}, {
  timestamps: true,
  paranoid: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at'
});

MerchantUserSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'fname',
    'type': 'string',
  }, {
    'field': 'lname',
    'type': 'string',
  }, {
    'field': 'email',
    'type': 'string',
  }
  ];
  return fieldArr;
};

export const MerchantUser = MerchantUserSchema;
MerchantUser.belongsToMany(MerchantPermissions, { through: MerchantUserPermissions });
MerchantUser.belongsTo(UserGroup);
MerchantUser.belongsTo(Language);
MerchantUser.hasMany(MerchantUserDetails);
MerchantUser.hasMany(MerchantUserPermissions);
MerchantUser.hasMany(MerchantUserContact);
MerchantUser.hasMany(MerchantUserMainAddress);