import DataTypes from 'sequelize';
import { widgets } from './widgets.model.mjs';
import {sequelizeCon} from '../../common/services/sequelize.mjs';

const merchantWidgetsSchema = sequelizeCon.define('merchant_widgets', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        allowNull: false,
        primaryKey: true,
    },

    order:{
        type: DataTypes.INTEGER,
        allowNull: true,
    },

    merchant_user_id: {
        type: DataTypes.STRING,
        unique: false
    },

    widget_id: {
        type: DataTypes.STRING,
        unique: false
    },

    widget_module_id: {
        type: DataTypes.STRING,
        unique: false
    },
}, {
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
});

export const merchantWidgets = merchantWidgetsSchema;
merchantWidgets.belongsTo(widgets);