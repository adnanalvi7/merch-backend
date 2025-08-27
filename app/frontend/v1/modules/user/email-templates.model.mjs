import DataTypes from "sequelize";
import {sequelizeCon} from '../../common/services/sequelize.mjs';
import { EmailCategory } from "./email_template_category.model.mjs"; 
import { MerchantUser } from "../merchantUser/merchantUser.model.mjs";

const MailTemplateSchema = sequelizeCon.define('mail_templates', {
  template_name: {
    type: DataTypes.STRING,
    trim: true,
  },
  subject: {
    type: DataTypes.STRING,
    trim: true,
  },
  emailFrom: {
    type: DataTypes.STRING,
    trim: true,
  },
  emailto: {
    type: DataTypes.TEXT,
    trim: true,
  },
  templateContent: {
    type: DataTypes.TEXT,
    trim: true,
  },
  attachments: {
    type: DataTypes.STRING,
    trim: true,
  },
  isDraft: {
    type: DataTypes.BOOLEAN,
    trim: true,
  },
  merchant_id: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  category_id: {
    type: DataTypes.UUID,
    trim: true,
  }
}, {
  timestamps: true,
  paranoid: false,
  createdAt: 'createdAt',
  updatedAt: 'updatedAt',
  deletedAt: 'deletedAt'
});

export const MailTemplate = MailTemplateSchema;
MailTemplate.belongsTo(MerchantUser, { foreignKey: 'merchant_id' });
MailTemplate.belongsTo(EmailCategory, { foreignKey: 'category_id' });
