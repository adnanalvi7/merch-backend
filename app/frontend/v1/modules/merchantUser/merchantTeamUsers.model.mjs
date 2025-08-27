import common from '../../common/services/common.mjs';
import DataTypes from 'sequelize';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import { MerchantTeam } from '../team/team.model.mjs';
import { MerchantUser } from './merchantUser.model.mjs';
import { MerchantRole } from '../merchantRole/merchantRole.model.mjs';


const MerchantTeamUsersSchema = sequelizeCon.define('merchant_team_users', {
  merchantTeamId: {
    type: DataTypes.UUID,
  },
  merchantUserId: {
    type: DataTypes.UUID,
    field: 'userId'
  },
  merchantUserRoleId: {
    type: DataTypes.INTEGER,
    field: 'roleId'
  },
  merchantRoleId: {
    type: DataTypes.INTEGER,
    field: 'roleId'
  },
}, {
  timestamps: true,
  paranoid: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at'
});

export const MerchantTeamUsers = MerchantTeamUsersSchema;
MerchantTeam.belongsToMany(MerchantUser, { through: MerchantTeamUsers });
MerchantUser.belongsToMany(MerchantTeam, { through: MerchantTeamUsers });
MerchantUser.belongsToMany(MerchantRole, {
  through: 'merchant_team_users', foreignkey: 'roleId', as: 'merRole',
});