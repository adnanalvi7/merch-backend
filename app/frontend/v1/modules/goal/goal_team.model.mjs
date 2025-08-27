/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
import { MerchantTeam } from '../team/team.model.mjs';
import { Goal } from './goal.model.mjs';

const GoalTeamSchema = sequelizeCon.define('goals_teams', {
  goalId: {
    type: DataTypes.INTEGER,
    required: [true, MessageModule.required('REQUIRED', 'COMMON', 'goalId')],
    field: 'goal_id'
  },
  merchantTeamId: {
    type: DataTypes.UUID,
    field: 'team_id'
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


export const GoalTeam = GoalTeamSchema;
MerchantTeam.belongsToMany(Goal, { through: GoalTeam });
Goal.belongsToMany(MerchantTeam, { through: GoalTeam });

