/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import {MessageModule} from '../../common/utilities/commonErrMessage.mjs';
import {sequelizeCon} from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';

const ItemImageSchema = sequelizeCon.define('item_images', {
  itemId: {
    type: DataTypes.STRING,    
    required: [true, MessageModule.required('REQUIRED', 'COMMON', 'itemId')],
    trim: true,
    field: 'item_id',
  },
  image: {
    type: DataTypes.INTEGER,
    required: [true, MessageModule.required('REQUIRED', 'COMMON', 'image')],
    trim: true,
  },
  images_order: {
    type: DataTypes.INTEGER,
    required: [true, MessageModule.required('REQUIRED', 'COMMON', 'image')],
    trim: true,
  },
  created_by: {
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

ItemImageSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
      'field': 'type_title',
      'type': 'string',
    }
  ];
  return fieldArr;
};

export const ItemImage = ItemImageSchema;