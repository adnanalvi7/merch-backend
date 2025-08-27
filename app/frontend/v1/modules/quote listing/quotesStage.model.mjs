/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
import { MerchantCustomer } from '../merchantCustomer/merchantCustomer.model.mjs';

const quotesStagesSchema = sequelizeCon.define('quotes_stages', {


  name: {
    type: DataTypes.STRING,
    trim: true,
  },

  contact_id: {
    type: DataTypes.STRING,
    trim: true,
  },

  color: {
    type: DataTypes.STRING,
    trim: true,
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


export const quotesStages = quotesStagesSchema;






