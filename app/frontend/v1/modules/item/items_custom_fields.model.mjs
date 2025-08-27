/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
// import { CustomerCustomField } from '../customerCustomField/customerCustomField.model.mjs';


const ItemsCustomFieldsSchema = sequelizeCon.define('items_custom_fields', {
  id: {
    type: DataTypes.UUID,
    primaryKey: true,
    trim: true,
    field: "id",
  },
  field_type_id: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  merchant_id: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  order: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  name: {
    type: DataTypes.STRING,
    trim: true,
  },
  status: {
    type: DataTypes.INTEGER,
    default: 1
  },
  created_by: {
    type: DataTypes.INTEGER,
    trim: true,
  }
}, {
  timestamps: true,
  paranoid: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at'
});

ItemsCustomFieldsSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'name',
    'type': 'string',
  }
  ];
  return fieldArr;
};

export const itemsCustomFields = ItemsCustomFieldsSchema;
// CustomerCustomFieldDatas.belongsTo(CustomerCustomField);





