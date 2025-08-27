/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
// import { CustomerCustomField } from '../customerCustomField/customerCustomField.model.mjs';


const CustomerCustomFieldDatasSchema = sequelizeCon.define('customer_custom_fields_datas', {
  merchantCustomerId: {
    type: DataTypes.UUID,
    trim: true,
    field: "customer_id",
  },
  field_type_id: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  customerCustomFieldId: {
    type: DataTypes.INTEGER,
    trim: true,
    field: "custom_field_id"
  },
  value: {
    type: DataTypes.TEXT,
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

CustomerCustomFieldDatasSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'name',
    'type': 'string',
  }
  ];
  return fieldArr;
};

export const CustomerCustomFieldDatas = CustomerCustomFieldDatasSchema;
// CustomerCustomFieldDatas.belongsTo(CustomerCustomField);





