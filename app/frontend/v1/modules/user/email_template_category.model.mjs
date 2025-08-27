import DataTypes from "sequelize";
import {sequelizeCon} from '../../common/services/sequelize.mjs';
import { Merchant } from "../merchant/merchant.model.mjs";

const EmailCategorySchema = sequelizeCon.define('email_template_category', {
  name: {
    type: DataTypes.STRING,
    trim: true,
  },
  merchant_id: {
    type: DataTypes.INTEGER,
    trim: true,
  }
}, {
  timestamps: true,
  paranoid: false,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at'
});

export const EmailCategory = EmailCategorySchema;
EmailCategory.belongsTo(Merchant, { foreignKey: 'merchant_id' });
