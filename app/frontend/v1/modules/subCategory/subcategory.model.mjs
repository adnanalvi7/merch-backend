/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
import { Category } from '../category/category.model.mjs';

const SubCategorySchema = sequelizeCon.define('subcategory', {
  categoryId: {
    type: DataTypes.STRING,
    required: [true, MessageModule.required('REQUIRED', 'COMMON', 'categoryId')],
    trim: true,
    field: 'category_id'
  },
  name: {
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

SubCategorySchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'type_title',
    'type': 'string',
  }
  ];
  return fieldArr;
};
SubCategorySchema.belongsTo(Category);

export const SubCategory = SubCategorySchema;