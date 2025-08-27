/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';



const MerchantCustomerFilterSchema = sequelizeCon.define('merchant_customer_filters', {
  merchantId: {
    type: DataTypes.INTEGER,
    trim: true,
    field: "merchant_id"
  },
  userId: {
    type: DataTypes.INTEGER,
    trim: true,
    field: "user_id"
  },
  title: {
    type: DataTypes.TEXT,
    trim: true
  },
  module: {
    type: DataTypes.STRING,
    trim: true
  },
  filter: {
    type: DataTypes.STRING,
    trim: true
  },
  rating: {
    type: DataTypes.INTEGER,
    trim: true
  },
  agentId: {
    type: DataTypes.INTEGER,
    trim: true,
    field: "agent_id"
  },
  souceContactId: {
    type: DataTypes.INTEGER,
    trim: true,
    field: "souce_contact_id"
  },
  value: {
    type: DataTypes.INTEGER,
    trim: true
  },
  startDate: {
    type: DataTypes.DATE,
    trim: true,
    field: "start_date"
  },
  endDate: {
    type: DataTypes.DATE,
    trim: true,
    field: "end_date"
  },
  lastUpdateStartDate: {
    type: DataTypes.DATE,
    trim: true,
    field: "last_update_start_date"
  },
  lastUpdateEndDate: {
    type: DataTypes.DATE,
    trim: true,
    field: "last_update_end_date"
  },
  organizationId: {
    type: DataTypes.INTEGER,
    trim: true,
    field: "organizationId"
  },
  status: {
    type: DataTypes.INTEGER,
    default: 1
  },
  filter_value_name: {
    type: DataTypes.TEXT
  },
  filter_key_name: {
    type: DataTypes.TEXT
  },
}, {
  timestamps: true,
  paranoid: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at'
});

MerchantCustomerFilterSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'name',
    'type': 'string',
  }
  ];
  return fieldArr;
};

export const MerchantCustomerFilter = MerchantCustomerFilterSchema;