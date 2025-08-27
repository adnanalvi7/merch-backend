/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import {MessageModule} from '../../common/utilities/commonErrMessage.mjs';
import {sequelizeCon} from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';

const ItemCommentSchema = sequelizeCon.define('item_comments', {
  itemId: {
    type: DataTypes.STRING,    
    required: [true, MessageModule.required('REQUIRED', 'COMMON', 'itemId')],
    trim: true,
    field: 'item_id',
  },
  commentId: {
    type: DataTypes.INTEGER,
    required: [true, MessageModule.required('REQUIRED', 'COMMON', 'commentId')],
    trim: true,
    field: 'comment_id',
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

ItemCommentSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
      'field': 'type_title',
      'type': 'string',
    }
  ];
  return fieldArr;
};

export const ItemComment = ItemCommentSchema;