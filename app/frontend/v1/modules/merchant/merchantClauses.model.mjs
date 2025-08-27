/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';

const MerchantClausesSchema = sequelizeCon.define('merchant_clauses', {
  merchantId: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  title: {
    type: DataTypes.STRING,
    trim: true,
  },  
  content: {
    type: DataTypes.STRING,
    trim: true,
  }, 
  status: {
    type: DataTypes.INTEGER,
    default: 1
  },
}, {
  timestamps: true,
  paranoid: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at'
});

MerchantClausesSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'userId',
    'type': 'string',
  }
  ];
  return fieldArr;
};

export const MerchantClauses = MerchantClausesSchema;
