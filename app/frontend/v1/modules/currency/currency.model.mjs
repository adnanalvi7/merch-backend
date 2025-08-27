/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import {MessageModule} from '../../common/utilities/commonErrMessage.mjs';
import {sequelizeCon} from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';

const CurrencySchema = sequelizeCon.define('currencies', {
  name: {
    type: DataTypes.STRING,    
    required: [true, MessageModule.required('REQUIRED', 'COMMON', 'name')],
    trim: true,
  },
  currency_code: {
    type: DataTypes.STRING,    
    trim: true,
  },
  currency_symbol: {
    type: DataTypes.STRING,    
    trim: true,
  },
  status: {
    type: DataTypes.INTEGER,
    trim: true,
  },
}, {
    timestamps: true,
    paranoid: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    deletedAt: 'deleted_at'
});

CurrencySchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
      'field': 'name',
      'type': 'string',
    },{
      'field': 'currency_code',
      'type': 'string',
    }
  ];
  return fieldArr;
};

export const Currency = CurrencySchema;