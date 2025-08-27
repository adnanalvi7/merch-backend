/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import {MessageModule} from '../../common/utilities/commonErrMessage.mjs';
import {sequelizeCon} from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
import { Bundle } from '../bundle/bundle.model.mjs';
import { Comment } from '../comment/comment.model.mjs';
import { ItemBundle } from './item_bundle.model.mjs';
import { ItemImage } from './item_image.model.mjs';
import { ItemComment } from './item_comment.model.mjs';
import { SubItem } from './sub_item.model.mjs';
import { ItemPrice } from './item_price.model.mjs';
import { ItemWareHouse } from './item_warehouse.model.mjs';
import { WareHouse } from '../wareHouse/warehouse.model.mjs';
import { ItemPriceTax } from './item_price_tax.model.mjs';
import { ItemAdditionalDetails } from './itemAdditionalDetails.model.mjs';
import { ItemAdditionalDetailsValue } from './itemAdditionalDetailsValue.model.mjs';
import { Category } from '../category/category.model.mjs';
import { SubCategory } from '../subCategory/subcategory.model.mjs';
import { itemsCustomFieldDatas } from './itemsCustomFieldData.model.mjs';
import { ItemsCustomFieldValues } from './itemsCustomFieldValues.model.mjs';
import { itemsCustomFields } from './items_custom_fields.model.mjs';



const ItemSchema = sequelizeCon.define('items', {
  name: {
    type: DataTypes.STRING,    
    required: [true, MessageModule.required('REQUIRED', 'COMMON', 'name')],
    trim: true,
  },
  code: {
    type: DataTypes.STRING,
    trim: true,
  },
  categoryId: {
    type: DataTypes.INTEGER,
    trim: true,
    field: 'category_id'
  },
  merchantId:{
    type: DataTypes.INTEGER,
    required: [true, MessageModule.required('REQUIRED', 'COMMON', 'merchantId')],
    trim: true,
  },
  subCategoryId: {
    type: DataTypes.INTEGER,
    trim: true,
    field: 'subcategory_id'
  },
  video_url: {
    type: DataTypes.STRING,
    trim: true,
  },
  
  website_url: {
    type: DataTypes.STRING,
    trim: true,
  },
  first_url_title: {
    type: DataTypes.STRING,
    trim: true,
  },
  item_service_type: {
    type: DataTypes.STRING,
    trim: true,
  },
  second_url_title: {
    type: DataTypes.STRING,
    trim: true,
  },
  unit_quantity:{
    type: DataTypes.STRING,
    trim: true,
  },
  item_color:{
    type: DataTypes.STRING,
    trim: true,
  },
  description: {
    type: DataTypes.STRING,
    trim: true,
  },
  description_es: {
    type: DataTypes.STRING,
    trim: true,
  },
  description_fr: {
    type: DataTypes.STRING,
    trim: true,
  },
  track_inventory: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  inventory: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  item_coming_form: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  item_type: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  unit: {
    type: DataTypes.STRING,
    trim: true,
  },
  item_coming_from: {
    type: DataTypes.STRING,
    trim: true,
  },
  out_of_stock: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  status: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  file: {
    type: DataTypes.STRING,
    trim: true,
  },
}, {
    timestamps: true,
    paranoid: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    deletedAt: 'deleted_at'
});

ItemSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
      'field': 'type_title',
      'type': 'string',
    }
  ];
  return fieldArr;
};

ItemSchema.belongsToMany(Bundle, {through: ItemBundle });
ItemSchema.belongsToMany(Comment, {through: ItemComment });
ItemSchema.belongsToMany(WareHouse, {through: ItemWareHouse });
ItemSchema.belongsTo(Category);
ItemSchema.belongsTo(SubCategory, {foreignKey: 'subcategory_id'});
ItemSchema.hasMany(ItemImage);
ItemSchema.hasMany(ItemPrice);
ItemSchema.hasMany(ItemPriceTax);
ItemSchema.hasMany(ItemAdditionalDetails);
ItemSchema.hasMany(itemsCustomFieldDatas);
ItemSchema.hasMany(ItemsCustomFieldValues)
ItemSchema.hasMany(itemsCustomFields);





export const Item = ItemSchema;

Item.belongsToMany(Item, { as: 'childitems', foreignKey: 'itemId', through: SubItem});
Item.belongsToMany(Item, { as: 'parents', foreignKey: 'subitemId', through: SubItem });