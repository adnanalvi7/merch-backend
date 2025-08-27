import DataTypes from 'sequelize';
import {
    merchantWidgets
} from './merchant_widgets.model.mjs';
import {
    sequelizeCon
} from '../../common/services/sequelize.mjs';

const widgetsSchema = sequelizeCon.define('widgets', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        allowNull: false,
        primaryKey: true,
    },

    title: {
        type: DataTypes.STRING
    },

    slug: {
        type: DataTypes.STRING
    },

    description: {
        type: DataTypes.STRING
    },
}, {
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
});

export const widgets = widgetsSchema;

// widgets.hasOne(merchantWidgets);