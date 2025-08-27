/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
import { UserGroup } from '../userGroup/userGroup.model.mjs';
import { AutomationTypes } from './automationTypes.model.mjs';
import { AutomationUserRelation } from './automation_user_relation.model.mjs';
import { AutomationProcess } from './automationProcess.model.mjs';

const AutomationSchema = sequelizeCon.define('automations', {
  name: {
    type: DataTypes.STRING,
    trim: true,
  },
  automationTypeId: {
    type: DataTypes.INTEGER,
    field: 'automation_type_id'
    // trim: true,
  },
  merchantId: {
    type: DataTypes.INTEGER,
    field: 'merchant_id',
    // trim: true,
  },
  status: {
    type: DataTypes.INTEGER,
    field: 'status',
    // trim: true,
  },
  description: {
    type: DataTypes.STRING,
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
      'field': 'automation_id',
      'type': 'intiger',
    }
  ];
  return fieldArr;
};
export const Automation = AutomationSchema;
Automation.belongsTo(AutomationTypes);

Automation.hasMany(AutomationProcess);



