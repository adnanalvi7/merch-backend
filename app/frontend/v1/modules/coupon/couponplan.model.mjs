import common from '../../common/services/common.mjs';
import DataTypes from 'sequelize';
import {sequelizeCon} from '../../common/services/sequelize.mjs';
import { Plan } from '../plan/plan.model.mjs';

const CouponPlanSchema = sequelizeCon.define('coupon_plans', {
  couponId: {
    type: DataTypes.INTEGER,
  },
  planId: {
    type: DataTypes.INTEGER,
  },  
}, {
  timestamps: true,  
}); 

CouponPlanSchema.belongsTo(Plan);

CouponPlanSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
      'field': 'couponId',
      'type': 'string',
    }
  ];
  return fieldArr;
};

export const CouponPlan = CouponPlanSchema;
