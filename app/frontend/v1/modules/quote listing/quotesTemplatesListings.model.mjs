/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
import { MerchantCustomer } from '../merchantCustomer/merchantCustomer.model.mjs';

const quotesTemplatesSchema = sequelizeCon.define('quotes_templates_listings', {

  
  id_number: {
    type: DataTypes.INTEGER,
    allowNull: false,
    autoIncrement: true,
    primaryKey: true,
  },

  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    allowNull: false,
  },

  client_name: {
    type: DataTypes.STRING,
    trim: true,
  },

  contact_id: {
    type: DataTypes.STRING,
    trim: true,
  },

  recurring_invoice_id: {
    type: DataTypes.STRING,
    trim: true,
  },

  payment: {
    type: DataTypes.STRING,
    trim: true,
  },

  organization: {
    type: DataTypes.STRING,
    trim: true,
  },

  agent: {
    type: DataTypes.STRING,
    trim: true,
  },

  merchant_id: {
    type: DataTypes.INTEGER,
    trim: true,
  },

  sales_order_status: {
    type: DataTypes.INTEGER,
    trim: true,
  },

  sales_order_cancel: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  
  stage_name: {
    type: DataTypes.STRING,
    trim: true,
  },

  stage_id: {
    type: DataTypes.STRING,
    trim: true,
  },

}, {
  timestamps: true,
  paranoid: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at'
});


export const quotesTemplate = quotesTemplatesSchema;






