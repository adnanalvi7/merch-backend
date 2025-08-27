/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import {MessageModule} from '../../common/utilities/commonErrMessage.mjs';
import {sequelizeCon} from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';

const ItemPriceSchema = sequelizeCon.define('item_prices', {
  itemId: {
    type: DataTypes.STRING,    
    required: [true, MessageModule.required('REQUIRED', 'COMMON', 'itemId')],
    trim: true,
    field: 'item_id',
  },
  price: {
    type: DataTypes.STRING,
    trim: true,
  },
  min_price: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  currency_id: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  discount: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  advance_unit_cal: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  sales_commission: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  sales_comm_type: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  fix_cost_per_unit: {
    type: DataTypes.INTEGER,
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

ItemPriceSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
      'field': 'type_title',
      'type': 'string',
    }
  ];
  return fieldArr;
};

export const ItemPrice = ItemPriceSchema;