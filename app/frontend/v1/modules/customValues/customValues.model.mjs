/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import {MessageModule} from '../../common/utilities/commonErrMessage.mjs';
import {sequelizeCon} from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';

const CustomValue = sequelizeCon.define('custom_values', {
  name: {
    type: DataTypes.STRING,    
    required: [true, MessageModule.required('REQUIRED', 'COMMON', 'name')],
    trim: true,
  },
  taxe_value: {
    type: DataTypes.STRING,    
    required: [true, MessageModule.required('REQUIRED', 'COMMON', 'taxe_value')],
    trim: true,
  },
  merchant_id: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  module_name: {
    type: DataTypes.STRING,
    trim: true,
  },
  dropdown_name: {
    type: DataTypes.STRING,
    trim: true,
  }
}, {
    timestamps: true,
    paranoid: true,
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    deletedAt: 'deletedAt'
});

export const CustomValues = CustomValue;