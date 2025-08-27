import common from '../../common/services/common.mjs';
import DataTypes from 'sequelize';
import {sequelizeCon} from '../../common/services/sequelize.mjs';
import { CouponPlan } from './couponplan.model.mjs';
import { Plan } from '../plan/plan.model.mjs';

const CouponSchema = sequelizeCon.define('coupons', {
  coupon_code:{
    type: DataTypes.STRING,
  },
  coupon_description:{
    type: DataTypes.STRING,
  },
  start_date:{
    type: DataTypes.DATE,
    nullable: true,
  },
  end_date:{
    type: DataTypes.DATE,
    nullable: true,
  },
  quantity: {
    type: DataTypes.INTEGER,
  },
  discount_type: {
    type: DataTypes.INTEGER,
  },
  discount: {
    type: DataTypes.INTEGER,
  },
  stripe_coupon_id: {
    type: DataTypes.STRING,
  }, 
  duration: {
    type: DataTypes.STRING,
  }, 
  duration_in_months: {
    type: DataTypes.INTEGER,
  }, 
  used_qty:{
    type: DataTypes.INTEGER,
    default: 0
  },
  users:{
    type: DataTypes.INTEGER,
    nullable: true,
  },
  status: {
    type: DataTypes.BOOLEAN,
    default: 0,
  },
}, {
  timestamps: true,
  paranoid: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at'
}); 

CouponSchema.belongsToMany(Plan, {through: CouponPlan});

CouponSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
      'field': 'coupon_code',
      'type': 'string',
    },
    {
      'field': 'coupon_description',
      'type': 'string',
    },
  ];
  return fieldArr;
};

export const Coupon = CouponSchema;
