/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import {MessageModule} from '../../common/utilities/commonErrMessage.mjs';
import {sequelizeCon} from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';

const SubTaskSchema = sequelizeCon.define('sub_tasks', {
  taskId: {
    type: DataTypes.INTEGER,    
    required: [true, MessageModule.required('REQUIRED', 'COMMON', 'taskId')],
    field: 'task_id'
  },
  name: {
    type: DataTypes.STRING,  
  },
  description: {
    type: DataTypes.STRING,  
  },
  status: {
    type: DataTypes.INTEGER,  
  },
  created_by: {
    type: DataTypes.INTEGER,
  },
}, {
    timestamps: true,    
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    deletedAt: 'deleted_at',
});

export const SubTask = SubTaskSchema;