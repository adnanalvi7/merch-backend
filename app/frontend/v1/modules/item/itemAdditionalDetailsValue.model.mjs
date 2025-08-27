/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import {MessageModule} from '../../common/utilities/commonErrMessage.mjs';
import {sequelizeCon} from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
import { ItemAdditionalDetails } from './itemAdditionalDetails.model.mjs';

const ItemAdditionalDetailsValueSchema = sequelizeCon.define('item_additional_details_values', {
  itemAdditionalDetailId: {
    type: DataTypes.STRING,    
    required: [true, MessageModule.required('REQUIRED', 'COMMON', '')],
    trim: true,
    field: 'additional_id',
  },
  value: {
    type: DataTypes.STRING,
    trim: true,
  },
  unit_id: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  unit_name: {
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

ItemAdditionalDetailsValueSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
      'field': 'type_title',
      'type': 'string',
    }
  ];
  return fieldArr;
};
// ItemAdditionalDetailsValueSchema.hasMany(ItemAdditionalDetails);
export const ItemAdditionalDetailsValue = ItemAdditionalDetailsValueSchema;