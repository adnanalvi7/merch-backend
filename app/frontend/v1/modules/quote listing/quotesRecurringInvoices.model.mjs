/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';

const quotesRecurringInvoices = sequelizeCon.define('quotes_recurring_invoices', {

  
  id_num: {
    type: DataTypes.INTEGER,
    allowNull: false,
    autoIncrement: true,
  },

  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    allowNull: false,
    primaryKey: true,
  },

  merchant_id: {
    type: DataTypes.INTEGER,
    trim: true,
  },

}, {
  timestamps: true,
  paranoid: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at'
});


export const quotesRecurring = quotesRecurringInvoices;






