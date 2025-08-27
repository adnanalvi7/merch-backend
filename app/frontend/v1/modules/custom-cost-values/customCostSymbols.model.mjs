import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';


const customCostSymbolsSchema = sequelizeCon.define('custom_cost_measurment_symbols', {
  name: {
    type: DataTypes.STRING,
    trim: true,
  },
  merchantId: {
    type: DataTypes.INTEGER,
    trim: true,
    field: 'merchant_id'
  }
}, {
  timestamps: true,
  paranoid: true,
  createdAt: 'createdAt',
  updatedAt: 'updatedAt',
  deletedAt: 'deletedAt'
});

customCostSymbolsSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'name',
    'type': 'string',
  }
  ];
  return fieldArr;
};

export const CustomCostSymbols = customCostSymbolsSchema;

