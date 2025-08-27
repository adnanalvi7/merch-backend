/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
import { AutomationProcessTypes } from './automationProcessTypes.model.mjs';

const AutomationProcessSchema = sequelizeCon.define('automation_processes', {
  automationId: {
    type: DataTypes.UUID,
    trim: true,
  },
  automationProcessTypeId: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  process_order: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  action: {
    type: DataTypes.STRING,
    trim: true,
  },
  mainTriggerId: {
    type: DataTypes.INTEGER,
    field: 'automation_trigger_id',
    trim: true,
  },
  triggerId: {
    type: DataTypes.INTEGER,
    field: 'trigger_id',
    trim: true,
  },
  triggerName: {
    type: DataTypes.STRING,
    field: 'trigger_title',
    trim: true,
  },
  Trigger: {
    type: DataTypes.STRING,
    field: 'trigger_name',
    trim: true,
  },
  Stage: {
    type: DataTypes.STRING,
    field: 'stage',
    trim: true,
  },
  Tag: {
    type: DataTypes.STRING,
    field: 'tag',
    trim: true,
  },
  Member: {
    type: DataTypes.STRING,
    field: 'member',
    trim: true,
  },
  Value: {
    type: DataTypes.STRING,
    field: 'value',
    trim: true,
  },
  Symbol: {
    type: DataTypes.STRING,
    field: 'symbol',
    trim: true,
  },
  Day: {
    type: DataTypes.STRING,
    field: 'day',
    trim: true,
  },
  Date: {
    type: DataTypes.DATE,
    field: 'date',
    trim: true,
  },
  Repeat: {
    type: DataTypes.STRING,
    field: 'repeat',
    trim: true,
  },
  ReminderTime: {
    type: DataTypes.STRING,
    field: 'reminder_time',
    trim: true,
  },
  Occurrence: {
    type: DataTypes.INTEGER,
    field: 'occurrence',
    trim: true,
  },
  Duration: {
    type: DataTypes.STRING,
    field: 'duration',
    trim: true,
  },
  delay: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  deal_type: {
    type: DataTypes.STRING,
    trim: true,
  },
  notes: {
    type: DataTypes.STRING,
    trim: true,
  },
  emailTemplateId: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  emailType: {
    type: DataTypes.INTEGER,
    field: 'email_type',
    trim: true,
  },
  stopAutomation: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  reminder_goals: {
    type: DataTypes.TEXT,
    trim: true,
  },
  reminder_description: {
    type: DataTypes.TEXT,
    trim: true,
  },
  task_goals: {
    type: DataTypes.TEXT,
    trim: true,
  },
  task_description: {
    type: DataTypes.TEXT,
    trim: true,
  },
  quote_data: {
    type: DataTypes.TEXT,
    trim: true,
  },
  task_type: {
    type: DataTypes.INTEGER,
    field: 'task_type',
    trim: true,
  },
  task_status: {
    type: DataTypes.INTEGER,
    field: 'task_status',
    trim: true,
  },
  task_due_day: {
    type: DataTypes.STRING,
    field: 'task_due_day',
    trim: true,
  },
}, {
  timestamps: true,
  paranoid: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at',
});

export const AutomationProcess = AutomationProcessSchema;
AutomationProcess.belongsTo(AutomationProcessTypes);