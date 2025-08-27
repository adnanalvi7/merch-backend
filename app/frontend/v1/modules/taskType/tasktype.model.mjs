/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';

const TaskTypeSchema = sequelizeCon.define('task_types', {
  type_title: {
    type: DataTypes.STRING,
    required: [true, MessageModule.required('REQUIRED', 'COMMON', 'type_title')],
    trim: true,
  },
  merchantId: {
    type: DataTypes.INTEGER,
    trim: true,
    field: 'merchant_id'
  },
  status: {
    type: DataTypes.INTEGER,
    trim: true,
  },
}, {
  timestamps: true,
  paranoid: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at'
});

TaskTypeSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'type_title',
    'type': 'string',
  }
  ];
  return fieldArr;
};

export const TaskType = TaskTypeSchema;