/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import {MessageModule} from '../../common/utilities/commonErrMessage.mjs';
import {sequelizeCon} from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';

const TaskStatusSchema = sequelizeCon.define('tasks_statuses', {
  name: {
    type: DataTypes.STRING,  
  },
  color: {
    type: DataTypes.TEXT,  
  },
  status: {
    type: DataTypes.INTEGER,
  },
  order: {
    type: DataTypes.INTEGER,
  },
  defaultCompleted: {
    type: DataTypes.INTEGER,
    field: 'default_completed'
  },
  merchantId: {
    type: DataTypes.INTEGER,
    field: 'merchant_id'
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

TaskStatusSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'name',
    'type': 'string',
  }
  ];
  return fieldArr;
};

export const TaskStatus = TaskStatusSchema;