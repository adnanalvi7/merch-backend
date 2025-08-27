
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
import { MerchantLeadDeals } from '../merchantCustomerLead/merchantLeadDeal.mjs';
import { MerchantUser } from '../merchantUser/merchantUser.model.mjs';

const MerchantLeadDealTagsSchema = sequelizeCon.define('merchant_lead_deal_tags', {
    merchant_lead_deal_id: {
      type: DataTypes.UUID,
      trim: true,
    },
    name: {
      type: DataTypes.TEXT,
      trim: true,
    },
    status: {
      type: DataTypes.INTEGER,
      trim: true,
    },
    merchant_user_id: {
      type: DataTypes.STRING,
      trim: true,
    }
  }, {
    timestamps: true,
    paranoid: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    deletedAt: 'deleted_at',
  });
  
  export const MerchantLeadDealTags = MerchantLeadDealTagsSchema;
  MerchantLeadDealTags.belongsTo(MerchantLeadDeals, { foreignKey: 'merchant_lead_deal_id' });
  MerchantLeadDealTags.belongsTo(MerchantUser, { foreignKey: 'merchant_user_id' });