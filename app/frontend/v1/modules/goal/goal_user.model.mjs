/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
import { Goal } from './goal.model.mjs';
import { MerchantUser } from '../merchantUser/merchantUser.model.mjs';

const GoalUserSchema = sequelizeCon.define('goals_users', {
  goalId: {
    type: DataTypes.INTEGER,
    required: [true, MessageModule.required('REQUIRED', 'COMMON', 'goalId')],
    field: 'goal_id'
  },
  merchantUserId: {
    type: DataTypes.INTEGER,
    field: 'user_id'
  },
  created_by: {
    type: DataTypes.INTEGER,
  },
}, {
  timestamps: true,
  paranoid: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at',
});

export const GoalUser = GoalUserSchema;
Goal.belongsToMany(MerchantUser, { through: GoalUser });
