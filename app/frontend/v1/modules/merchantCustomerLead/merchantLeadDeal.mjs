/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
import { dealActionDetails } from './merchantDealActionDetails.model.mjs';


const MerchantLeadDealsSchema = sequelizeCon.define('merchant_lead_deals', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        allowNull: false,
        primaryKey: true
    },
    merchantCustomerLeadId: {
        type: DataTypes.INTEGER,
        trim: true,
        field: 'merchant_customer_lead_id'
    },
    merchant_id: {
        type: DataTypes.STRING,
        trim: true,
    },
    merchant_user_id: {
        type: DataTypes.UUID,
        trim: true,
    },
    related_to: {
        type: DataTypes.STRING,
        trim: true,
    },
    deal_type_id: {
        type: DataTypes.STRING,
        trim: true,
    },
    status: {
        type: DataTypes.INTEGER,
        trim: true,
    },
    value: {
        type: DataTypes.STRING,
        trim: true,
    },
    is_important: {
        type: DataTypes.BOOLEAN,
        trim: true,
    },
    lead_number: {
        type: DataTypes.STRING,
        trim: true,
    },
    activity_id: {
        type: DataTypes.UUID,
        trim: true,
    },
    deal_progress: {
        type: DataTypes.STRING,
        trim: true,
    },
    action: {
        type: DataTypes.INTEGER,
        trim: true,
    },
    reason: {
        type: DataTypes.STRING,
        trim: true,
    },
    name: {
        type: DataTypes.STRING,
        trim: true,
    },
    is_deactivated: {
        type: DataTypes.BOOLEAN,
        default: 0
    },
    description: {
        type: DataTypes.STRING,
        trim: true,
    },
    forecast_date: {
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

export const MerchantLeadDeals = MerchantLeadDealsSchema;