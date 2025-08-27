/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
import { MerchantLeadDeals } from './merchantLeadDeal.mjs';

const dealActionDetailsSchema = sequelizeCon.define('deal_action_details', {
   
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    allowNull: false,
    primaryKey: true,
  },

  merchant_user_id: {
    type: DataTypes.STRING,
    trim: true,
  },

  merchant_lead_deal_id: {
    type: DataTypes.STRING,
    trim: true,
  },
  merchantLeadDealId: {
    type: DataTypes.STRING,
    trim: true,
    field: 'merchant_lead_deal_id'
  },  

  status: {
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

export const dealActionDetails = dealActionDetailsSchema;




