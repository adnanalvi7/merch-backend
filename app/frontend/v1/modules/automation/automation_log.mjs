import DataTypes from 'sequelize';
import {sequelizeCon} from '../../common/services/sequelize.mjs';

const AutomationsLogSchema = sequelizeCon.define('automations_logs', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    allowNull: false,
    primaryKey: true
  },
  merchant_id: {
    type: DataTypes.UUID,
    trim: true,
  },
  automation_id: {
    type: DataTypes.UUID,
    trim: true,
  },
  automation_type: {
    type: DataTypes.UUID,
    trim: true,
  },
  email_type: {
    type: DataTypes.UUID,
    trim: true,
  },
  automation_process_type: {
    type: DataTypes.UUID,
    trim: true,
  },
  user_id: {
    type: DataTypes.UUID,
    trim: true,
  },
  status: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  automation_run_time: {
    type: DataTypes.DATE,
    trim: true,
  },
  process_order: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  due_date: {
    type: DataTypes.DATE,
    trim: true,
  },
  automation_process_id: {
    type: DataTypes.UUID,
    trim: true,
  },
  contact_id: {
    type: DataTypes.UUID,
    trim: true,
  },
  lead_id: {
    type: DataTypes.UUID,
    trim: true,
  }
}, {
  timestamps: true,
  paranoid: false,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at'
});

export const AutomationsLog = AutomationsLogSchema;
