/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
import { MerchantUser } from '../merchantUser/merchantUser.model.mjs';
import { TaskUser } from './task_user.model.mjs';
import { SubTask } from './sub_task.model.mjs';
import { TaskStatus } from './task_status_user.model.mjs';


const TaskSchema = sequelizeCon.define('tasks', {
  name: {
    type: DataTypes.STRING,
    required: [true, MessageModule.required('REQUIRED', 'COMMON', 'name')],
    trim: true,
  },
  type: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  taskTypeId: {
    type: DataTypes.INTEGER,
    trim: true,
    field: 'type'
  },
  reminder: {
    type: DataTypes.STRING,
    trim: true,
  },
  reminder_date: {
    type: DataTypes.DATE,
    trim: true,
  },
  related_to: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  priority: {
    type: DataTypes.STRING,
    trim: true,
  },
  priority_color: {
    type: DataTypes.TEXT,
    trim: true,
  },
  task_status: {
    type: DataTypes.STRING,
    trim: true,
  },
  tasksStatusId: {
    type: DataTypes.INTEGER,
    trim: true,
    field: 'task_status'
  },
  due_date: {
    type: DataTypes.DATE,
    trim: true,
  },
  description: {
    type: DataTypes.STRING,
    trim: true,
  },
  user_notify_task: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  email: {
    type: DataTypes.TEXT,
    trim: true,
  },
  status: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  created_by: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  merchant_id: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  merchantId: {
    type: DataTypes.INTEGER,
    trim: true,
    field: 'merchant_id'
  },
  mark_as_completed: {
    type: DataTypes.INTEGER,
    trim: true,
    field: 'mark_as_completed'
  },
  mark_as_cancel: {
    type: DataTypes.INTEGER,
    trim: true,
    field: 'mark_as_cancel'
  },
  repeat_times: {
    type: DataTypes.INTEGER,
    trim: true,
    field: 'repeat_times'
  },
  occurrence: {
    type: DataTypes.INTEGER,
    trim: true,
    field: 'occurrence'
  }, 
  duration: {
    type: DataTypes.INTEGER,
    trim: true,
    field: 'duration'
  }, 
  reminder_time: {
    type: DataTypes.STRING,
    trim: true,
    field: 'reminder_time'
  },  
  task_or_reminder: {
    type: DataTypes.INTEGER,
    trim: true,
    field: 'task_or_reminder'
  },
  read_by: {
    type: DataTypes.TEXT,
    trim: true,
    field: 'read_by'
  },
  parent_id: {
    type: DataTypes.UUID,
    trim: true,
  },
}, {
  timestamps: true,
  paranoid: false,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at'
});

TaskSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'name',
    'type': 'string',
  },
  {
    'field': 'description',
    'type': 'string',
  }
  ];
  return fieldArr;
};
TaskSchema.belongsToMany(MerchantUser, { through: TaskUser });
TaskSchema.belongsTo(TaskStatus);
export const Task = TaskSchema;

Task.hasMany(TaskUser);
Task.hasMany(SubTask);