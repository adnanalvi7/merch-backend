/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';


const MerchantLeadDealStagesSchema = sequelizeCon.define('merchant_deal_stages', {   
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

export const MerchantLeadDealStages = MerchantLeadDealStagesSchema;
