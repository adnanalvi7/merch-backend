import common from '../../common/services/common.mjs';
import DataTypes from 'sequelize';
import {sequelizeCon} from '../../common/services/sequelize.mjs';
import { Plan } from './plan.model.mjs';

const PlanModuleSchema = sequelizeCon.define('plan_modules', {
  planId:{
    type: DataTypes.INTEGER,
  },
  merchantModuleId:{
    type: DataTypes.INTEGER,
  },
}, {
  timestamps: true
});

export const PlanModule = PlanModuleSchema;
