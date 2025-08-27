/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
import { CustomerCustomFieldValues } from './customerCustomFieldValues.model.mjs';
import { CustomerCustomFieldDatas } from '../merchantCustomer/customerCustomFieldData.model.mjs';


const CustomerCustomFieldSchema = sequelizeCon.define('customer_custom_fields', {
  name: {
    type: DataTypes.STRING,
    trim: true,
  },
  merchantId: {
    type: DataTypes.INTEGER,
    trim: true,
    field: "merchant_id"
  },
  field_type_id: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  order: {
    type: DataTypes.INTEGER,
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

CustomerCustomFieldSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'name',
    'type': 'string',
  }
  ];
  return fieldArr;
};

CustomerCustomFieldSchema.hasMany(CustomerCustomFieldValues)
CustomerCustomFieldSchema.hasMany(CustomerCustomFieldDatas)
export const CustomerCustomField = CustomerCustomFieldSchema;

