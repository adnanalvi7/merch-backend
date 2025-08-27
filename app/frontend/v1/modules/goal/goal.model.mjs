/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
import { GoalMeasure } from '../goalMeasure/goalmeasure.model.mjs';

const GoalSchema = sequelizeCon.define('goals', {
  name: {
    type: DataTypes.STRING,
    required: [true, MessageModule.required('REQUIRED', 'COMMON', 'name')],
    trim: true,
  },
  type: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  description: {
    type: DataTypes.STRING,
    trim: true,
  },
  goalsMeasureId: {
    type: DataTypes.INTEGER,
    trim: true,
    field: 'goal_measure'
  },
  goal_value: {
    type: DataTypes.STRING,
    trim: true,
  },
  starting_date: {
    type: DataTypes.STRING,
    trim: true,
  },
  ending_date: {
    type: DataTypes.STRING,
    trim: true,
  },
  color: {
    type: DataTypes.STRING,
    trim: true,
  },
  goal_num_val: {
    type: DataTypes.STRING,
    trim: true,
  },
  icon: {
    type: DataTypes.INTEGER,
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
  merchantId: {
    type: DataTypes.INTEGER,
    trim: true,
    field: 'merchant_id'
  },
  order: {
    type: DataTypes.INTEGER,
    trim: true,
    field: 'order'
  },
}, {
  timestamps: true,
  paranoid: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at'
});

GoalSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'name',
    'type': 'string',
  }
  ];
  return fieldArr;
};

export const Goal = GoalSchema;

Goal.belongsTo(GoalMeasure);




