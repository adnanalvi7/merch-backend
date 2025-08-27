/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';

const MerchantCouponCodeSchema = sequelizeCon.define('merchant_coupon_codes', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    allowNull: false,
    primaryKey: true
  },
  merchant_id: {
    type: DataTypes.UUID,
    allowNull: true
  },
  merchant_user_id: {
    type: DataTypes.UUID,
    allowNull: true
  },
  coupon_id: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  coupon_code: {
    type: DataTypes.INTEGER,
    allowNull: true
  }
}, {
  timestamps: true,
  paranoid: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at'
});

export const MerchantCouponCode = MerchantCouponCodeSchema;
