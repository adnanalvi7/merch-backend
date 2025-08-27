import DataTypes from 'sequelize';
import {sequelizeCon} from '../../common/services/sequelize.mjs';

const PlanAddonSchema = sequelizeCon.define('plan_addons', {
  planId: {
    type: DataTypes.INTEGER,
  },
  addonId: {
    type: DataTypes.INTEGER,
  },
}, {
  timestamps: true
});

export const PlanAddon = PlanAddonSchema;

PlanAddon.sync({ alter: false });
