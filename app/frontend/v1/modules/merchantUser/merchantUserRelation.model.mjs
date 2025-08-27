import common from '../../common/services/common.mjs';
import DataTypes from 'sequelize';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import { MerchantUser } from './merchantUser.model.mjs';
import { MerchantRole } from '../merchantRole/merchantRole.model.mjs';
import { Merchant } from '../merchant/merchant.model.mjs';


const MerchantUserRelationSchema = sequelizeCon.define('merchant_user_relations', {
  merchantUserId: {
    type: DataTypes.UUID,
    field: 'user_id'
  },
  merchantId: {
    type: DataTypes.INTEGER,
    field: 'merchant_id'
  },
  roleId: {
    type: DataTypes.STRING,
    field: 'role_id'
  },
  merchantRoleId: {
    type: DataTypes.STRING,
    field: 'role_id'
  },
  stripeSubscriptionId: {
    type: DataTypes.STRING,
    trim: true,
    field: 'stripe_subscription_id'
  },
  stripe_subscription_data: {
    type: DataTypes.TEXT,
    trim: true,    
  },
  superadmin: {
    type: DataTypes.INTEGER
  },
  deactiveDate: {
    type: DataTypes.DATEONLY
  },
  status: {
    type: DataTypes.INTEGER
  },
}, {
  timestamps: true,
  paranoid: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at'
});
MerchantUserRelationSchema.belongsTo(MerchantUser)
export const MerchantUserRelation = MerchantUserRelationSchema;
// MerchantUser.belongsToMany(Merchant, { through: MerchantUserRelation });
MerchantUser.belongsToMany(MerchantRole, {
  through: 'merchant_user_relations', as: 'merUserRole', foreignkey: 'role_id'
});
