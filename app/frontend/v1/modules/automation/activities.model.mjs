/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
import { MainActivities } from './main_activity.model.mjs';


const ActivitiesSchema = sequelizeCon.define('activities', {
  name: {
    type: DataTypes.STRING,
    trim: true,
  },
  activityMain_id: {
    type: DataTypes.INTEGER,
    trim: true,
  }
}, {
  timestamps: true,
  paranoid: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at',
});

export const Activities = ActivitiesSchema;
Activities.belongsTo(MainActivities, { foreignKey: 'activityMain_id' });


