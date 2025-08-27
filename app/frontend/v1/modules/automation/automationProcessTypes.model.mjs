/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';


const AutomationProcessTypesSchema = sequelizeCon.define('automation_process_types', {
  name: {
    type: DataTypes.STRING,
    trim: true,
  },
}, {
  timestamps: true,
  paranoid: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at',
});

export const AutomationProcessTypes = AutomationProcessTypesSchema;


