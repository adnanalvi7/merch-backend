/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';

const MerchantCustomerLeadSchema = sequelizeCon.define('merchant_customer_leads', {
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
  merchant_customer_id: {
    type: DataTypes.UUID,
    allowNull: true
  },
  sequence_number: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  is_important: {
    type: DataTypes.BOOLEAN,
    default: false
  }
}, {
  timestamps: true,
  paranoid: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at'
});

export const MerchantCustomerLead = MerchantCustomerLeadSchema;
