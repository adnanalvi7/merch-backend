import DataTypes from 'sequelize';
import { sequelizeCon } from '../../common/services/sequelize.mjs';

const MerchantModuleSchema = sequelizeCon.define('merchant_modules', {
  name: {
    type: DataTypes.STRING,
    allowNull: false
  }
}, {
  timestamps: true,
  paranoid: true,
});

MerchantModuleSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'name',
    'type': 'string',
  },
  ];
  return fieldArr;
};

export const MerchantModule = MerchantModuleSchema;
