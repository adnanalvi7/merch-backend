/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
import { MerchantCustomer } from '../merchantCustomer/merchantCustomer.model.mjs';
import { MerchantLeadDeals } from './merchantLeadDeal.mjs';
import { dealActionDetails } from './merchantDealActionDetails.model.mjs';

const MerchantCustomerLeadsSchema = sequelizeCon.define('merchant_customer_leads', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    allowNull: false,
    primaryKey: true
  },
  merchantCustomerId: {
    type: DataTypes.STRING,
    trim: true,
    field: 'merchant_customer_id'
  },
  merchantUserId: {
    type: DataTypes.INTEGER,
    trim: true,
    field: 'merchant_user_id'
  },
  merchantId: {
    type: DataTypes.INTEGER,
    trim: true,
    field: 'merchant_id'
  },
  sequenceNumber: {
    type: DataTypes.INTEGER,
    trim: true,
    field: 'sequence_number'
  },
  is_deactivated: {
    type: DataTypes.BOOLEAN,
    default: 0
  },
}, {
  timestamps: true,
  paranoid: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at'
});

MerchantCustomerLeadsSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'name',
    'type': 'string',
  }
  ];
  return fieldArr;
};

export const MerchantCustomerLeads = MerchantCustomerLeadsSchema;
MerchantCustomerLeads.belongsTo(MerchantCustomer);
MerchantCustomerLeads.hasMany(MerchantLeadDeals)