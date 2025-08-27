/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
import { UserGroup } from '../userGroup/userGroup.model.mjs';
import { AutomationTypes } from './automationTypes.model.mjs';
import { Automation } from './automation.model.mjs';
import { MerchantUser } from '../merchantUser/merchantUser.model.mjs';


const AutomationSchema = sequelizeCon.define('automation_user_relations', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    allowNull: false,
    primaryKey: true
  },
  automationId: {
    type: DataTypes.INTEGER,
    field: 'automation_id',
    trim: true,
  },
  team_id: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  merchant_id: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  user_id: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  status: {
    type: DataTypes.INTEGER,
    // trim: true,
  },
  number_of_runs: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  last_run_time: {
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

AutomationSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [
    {
      'field': 'username',
      'type': 'string',
    }
  ];
  return fieldArr;
};
export const AutomationUserRelation = AutomationSchema;
AutomationUserRelation.belongsTo(MerchantUser, { foreignKey: 'user_id' });



