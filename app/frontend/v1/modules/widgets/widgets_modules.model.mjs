import DataTypes from 'sequelize';
import { merchantWidgets } from './merchant_widgets.model.mjs';
import { widgets } from './widgets.model.mjs';
import {sequelizeCon} from '../../common/services/sequelize.mjs';


const widgetsModulesSchema = sequelizeCon.define('widgets_modules', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        allowNull: false,
        primaryKey: true,
    },

    name: {
        type: DataTypes.STRING
    },

    status: {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 1
    },
}, {
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
});

export const widgetsModules = widgetsModulesSchema;

// widgetsModulesSchema.belongsToMany(() => widgets,()=> merchantWidgets);


