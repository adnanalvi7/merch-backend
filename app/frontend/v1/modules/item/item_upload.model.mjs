/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import {MessageModule} from '../../common/utilities/commonErrMessage.mjs';
import {sequelizeCon} from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';

const ItemUploadSchema = sequelizeCon.define('uploaded_items', {
  item_id: {
    type: DataTypes.INTEGER,    
    trim: true,
    field: 'item_id',
  },
  id: {
    type: DataTypes.UUID,
    primaryKey: true,
    trim: true,
    field: "id",
  },
  status: {
    type: DataTypes.BOOLEAN,
    trim: true,
  },
  name: {
    type: DataTypes.STRING,
    trim: true,
  },
  item_code: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  created_by: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  merchant_id: {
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

ItemUploadSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
      'field': 'type_title',
      'type': 'string',
    }
  ];
  return fieldArr;
};

export const ItemUploaded = ItemUploadSchema;