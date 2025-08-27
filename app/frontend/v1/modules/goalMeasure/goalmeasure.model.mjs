/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import {MessageModule} from '../../common/utilities/commonErrMessage.mjs';
import {sequelizeCon} from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';

const GoalMeasureSchema = sequelizeCon.define('goals_measures', {
  measure_title: {
    type: DataTypes.STRING,    
    required: [true, MessageModule.required('REQUIRED', 'COMMON', 'measure_title')],
    trim: true,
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

GoalMeasureSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
      'field': 'measure_title',
      'type': 'string',
    }
  ];
  return fieldArr;
};

export const GoalMeasure = GoalMeasureSchema;