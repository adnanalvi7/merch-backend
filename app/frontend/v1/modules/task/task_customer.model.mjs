/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import {MessageModule} from '../../common/utilities/commonErrMessage.mjs';
import {sequelizeCon} from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';

const TaskCustomerSchema = sequelizeCon.define('tasks_customer', {
  taskId: {
    type: DataTypes.INTEGER,    
    required: [true, MessageModule.required('REQUIRED', 'COMMON', 'taskId')],
    field: 'task_id'
  },
  merchantCustomerId: {
    type: DataTypes.INTEGER,  
    field: 'merchant_customer_id'
  },
  created_by: {
    type: DataTypes.UUID,
    allowNull: true
  },
}, {
    timestamps: true,
    paranoid: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    deletedAt: 'deleted_at',
});


export const TaskCustomer = TaskCustomerSchema;