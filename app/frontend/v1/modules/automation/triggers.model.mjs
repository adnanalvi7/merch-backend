/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
import { AutomationTriggers } from './automation_triggers.model.mjs';


const TriggersSchema = sequelizeCon.define('triggers', {
  name: {
    type: DataTypes.STRING,
    trim: true,
  },
  automation_trigger_id: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  data: {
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

export const Triggers = TriggersSchema;
Triggers.belongsTo(AutomationTriggers, { foreignKey: 'automation_trigger_id' });


