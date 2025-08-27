/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';


const MerchantLeadDealTypesSchema = sequelizeCon.define('merchant_lead_deal_tags', {
    merchant_lead_deal_id: {
        type: DataTypes.UUID,
        trim: true,        
    },
    name: {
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

export const MerchantLeadDealTypes = MerchantLeadDealTypesSchema;
