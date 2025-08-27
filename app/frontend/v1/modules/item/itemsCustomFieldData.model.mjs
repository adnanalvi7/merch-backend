/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
import { v4 as uuidv4 } from 'uuid';

// import { CustomerCustomField } from '../customerCustomField/customerCustomField.model.mjs';


const ItemsCustomFieldDatasSchema = sequelizeCon.define('items_custom_field_datas', {
  id: {
    type: DataTypes.UUID,
    defaultValue: () => uuidv4(),
    primaryKey: true,
    trim: true,
    field: "id",
  },
  field_type_id: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  customerCustomFieldId: {
    type: DataTypes.INTEGER,
    trim: true,
    field: "customerCustomFieldId"
  },
  value: {
    type: DataTypes.SMALLINT,
    trim: true,
  },
  status: {
    type: DataTypes.INTEGER,
    default: 1
  },
  itemId: {
    type: DataTypes.STRING,    
    required: [true, MessageModule.required('REQUIRED', 'COMMON', 'itemId')],
    trim: true,
    
  },
  // created_by: {
  //   type: DataTypes.INTEGER,
  //   trim: true,
  // }
}, {
  timestamps: true,
  paranoid: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at'
});

ItemsCustomFieldDatasSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'name',
    'type': 'string',
  }
  ];
  return fieldArr;
};

export const itemsCustomFieldDatas = ItemsCustomFieldDatasSchema;
// CustomerCustomFieldDatas.belongsTo(CustomerCustomField);





