/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';

const NotificationSchema = sequelizeCon.define('notifications', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    allowNull: false,
    primaryKey: true
  },
  fromMerchantId: {
    type: DataTypes.INTEGER,
    field: 'fromMerchantId',
    trim: true,
    allowNull:true,
  },
  toMerchantId: {
    type: DataTypes.INTEGER,
    field: 'toMerchantId',
    trim: true,
    allowNull:true,
  },
  moduleId:{
    type: DataTypes.UUID,
    field: 'moduleId',
    trim: true,
    allowNull:true,
  },
  module: {
    type: DataTypes.STRING,
    allowNull:true,
    trim: true
  },
  description: {
    type: DataTypes.TEXT,
    trim: true,
    allowNull:true
  },
  is_read: {
    type: DataTypes.BOOLEAN,
    trim: true,
    default:false
  },
  read_by: {
    type: DataTypes.TEXT,
    trim: true,
    default:false
  },
  notification_date: {
    type: DataTypes.DATE,
    trim: true,
    default:false
  },
  notifications_data: {
    type: DataTypes.TEXT,
    trim: true,
    default:false
  }
}, {
  timestamps: true,
  paranoid: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at'
});

export const Notification = NotificationSchema;
