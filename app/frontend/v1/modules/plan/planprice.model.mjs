import common from '../../common/services/common.mjs';
import DataTypes from 'sequelize';
import {sequelizeCon} from '../../common/services/sequelize.mjs';
import { Plan } from './plan.model.mjs';

const PlanPriceSchema = sequelizeCon.define('plan_prices', {
  price:{
    type: DataTypes.FLOAT,
    allowNull: false
  },
  totalPrice:{
    type: DataTypes.FLOAT,
  },
  duration: {
    type: DataTypes.STRING,
    allowNull: false
  },  
  planId:{
    type: DataTypes.INTEGER,
  },
  stripePriceId:{
    type: DataTypes.STRING,
  },  
  defaultPlan: {
    type: DataTypes.INTEGER,
    field: 'default_plan'
  },
}, {
  timestamps: true,
  paranoid: true,  
  deletedAt: 'deletedAt'
});

// PlanPriceSchema.hasOne(Plan);

PlanPriceSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
      'field': 'price',
      'type': 'string',
    },   
  ];
  return fieldArr;
};
PlanPriceSchema.belongsTo(Plan);

export const PlanPrice = PlanPriceSchema;

