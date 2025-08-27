import DataTypes from 'sequelize';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import { PlanModule } from './planmodule.model.mjs';
import { MerchantModule } from './merchantmodule.model.mjs';
import { Addon } from '../addon/addon.model.mjs';
import { PlanAddon } from '../addon_plan/addonplan.model.mjs';

const PlanSchema = sequelizeCon.define('plans', {
  name: {
    type: DataTypes.STRING,
    unique: true
  },
  description: {
    type: DataTypes.STRING,
  },
  es_description: {
    type: DataTypes.STRING,
  },
  fr_description: {
    type: DataTypes.STRING,
  },
  discount: {
    type: DataTypes.INTEGER,
  },
  users: {
    type: DataTypes.INTEGER,
  },
  quotes: {
    type: DataTypes.INTEGER,
  },
  leads: {
    type: DataTypes.INTEGER,
  },
  contacts: {
    type: DataTypes.INTEGER,
  },
  items: {
    type: DataTypes.INTEGER,
  },
  freeIntegration: {
    type: DataTypes.TEXT
  },
  private: {
    type: DataTypes.INTEGER,
    default: 0,
  },
  stripeProductId: {
    type: DataTypes.STRING,
  },
  status: {
    type: DataTypes.INTEGER,
    default: 1,
  },
  freeTrial: {
    type: DataTypes.INTEGER, 
  },
  isDefault:{
    type: DataTypes.INTEGER,
    default: 0,
    field: 'is_default',
  },
  pay_as_you_go : {
    type: DataTypes.INTEGER,    
  }
}, {
  timestamps: true,
  paranoid: true
});

// PlanSchema.hasMany(PlanPrice);

PlanSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'name',
    'type': 'string',
  },
  ];
  return fieldArr;
};
PlanSchema.belongsToMany(MerchantModule, { through: PlanModule });
PlanSchema.belongsToMany(Addon, { through: PlanAddon });
export const Plan = PlanSchema;
