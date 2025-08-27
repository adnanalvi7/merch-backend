/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import DataTypes from 'sequelize';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { CustomValues } from '../customValues/customValues.model.mjs';


const ItemPriceTaxSchema = sequelizeCon.define('item_prices_taxs', {
  itemId: {
    type: DataTypes.STRING,    
    required: [true, MessageModule.required('REQUIRED', 'COMMON', 'itemId')],
    trim: true,
    field: 'item_id',
  },
  customValueId: {
    type: DataTypes.INTEGER,
    trim: true,
    field:'customValueId',
  },
  taxe_value: {
    type: DataTypes.STRING,
    trim: true,
  },
  status: {
    type: DataTypes.INTEGER,
    trim: true,
  },
},
{
    timestamps: true,
    paranoid: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    deletedAt: 'deleted_at'
}
);

ItemPriceTaxSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
      'field': 'type_title',
      'type': 'string',
    }
  ];
  return fieldArr;
};

export const ItemPriceTax = ItemPriceTaxSchema;
ItemPriceTax.belongsTo(CustomValues);