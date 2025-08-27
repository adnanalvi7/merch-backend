import common from '../../common/services/common.mjs';
import DataTypes from 'sequelize';
import {sequelizeCon} from '../../common/services/sequelize.mjs';
import { PlanAddon } from '../addon_plan/addonplan.model.mjs';
import { Plan } from '../plan/plan.model.mjs';

const AddonSchema = sequelizeCon.define('addons', {
  name:{
      type: DataTypes.STRING,
  },
  description:{
      type: DataTypes.STRING,
  },
  es_description: {
    type: DataTypes.STRING,
  },
  fr_description: {
    type: DataTypes.STRING,
  },
  price:{
    type: DataTypes.FLOAT,
  },
  totalPrice:{
    type: DataTypes.FLOAT,
  },
  stripeProductId:{
    type: DataTypes.STRING,
  },
  stripePriceId:{
    type: DataTypes.STRING,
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
  status:{
    type: DataTypes.INTEGER,
    default: 1,
  },  
}, {
  timestamps: true,
  paranoid: true,  
  deletedAt: 'deletedAt'
});


AddonSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
      'field': 'name',
      'type': 'string',
    },
    {
      'field': 'description',
      'type': 'string',
    },
    {
      'field': 'price_a',
      'type': 'Number',
    },
    {
      'field': 'price_b',
      'type': 'Number',
    },
  ];
  return fieldArr;
};


export const Addon = AddonSchema;

// Addon.belongsToMany(Plan, {through: PlanAddon});
