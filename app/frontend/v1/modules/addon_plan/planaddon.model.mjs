import DataTypes from 'sequelize';
import {sequelizeCon} from '../../common/services/sequelize.mjs';
import { Plan } from '../plan/plan.model.mjs';

const AddonPlanSchema = sequelizeCon.define('addon_plans', {
  planId: {
    type: DataTypes.INTEGER,
  },
  addonId: {
    type: DataTypes.INTEGER,
  },
}, {
  timestamps: true
});

AddonPlanSchema.belongsTo(Plan, {foreignKey: 'planId'});

export const AddonPlan = AddonPlanSchema;

AddonPlan.sync({ alter: false });
