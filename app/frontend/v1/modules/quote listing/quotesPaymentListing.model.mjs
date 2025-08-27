/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
import { MerchantCustomer } from '../merchantCustomer/merchantCustomer.model.mjs';

const quotesPaymentListingSchema = sequelizeCon.define('payment_listing_tables', {


  organization_name: {
    type: DataTypes.STRING,
    trim: true,
  },

  quote_id: {
    type: DataTypes.STRING,
    trim: true,
  },

  recurring_invoice_id: {
    type: DataTypes.STRING,
    trim: true,
  },

  recurring_id: {
    type: DataTypes.STRING,
    trim: true,
  },

  organization_profile: {
    type: DataTypes.STRING,
    trim: true,
  },

  organization_id: {
    type: DataTypes.STRING,
    trim: true,
  },

  
  status: {
    type: DataTypes.STRING,
    trim: true,
  },

  invoice_id: {
    type: DataTypes.STRING,
    trim: true,
  },

  action: {
    type: DataTypes.STRING,
    trim: true,
  },

  total_amount: {
    type: DataTypes.STRING,
    trim: true,
  },

  contact_id: {
    type: DataTypes.STRING,
    trim: true,
  },

  contact_name: {
    type: DataTypes.STRING,
    trim: true,
  },

  contact_profile: {
    type: DataTypes.STRING,
    trim: true,
  },

  merchant_id: {
    type: DataTypes.INTEGER,
    trim: true,
  },

  due_date:{
    type: DataTypes.DATE,
    trim: true,
  }

}, {
  timestamps: true,
  paranoid: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at'
});


export const quotesPaymentListing = quotesPaymentListingSchema;






