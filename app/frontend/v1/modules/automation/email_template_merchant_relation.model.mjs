/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
import { EmailTemplate } from '../user/emailtemplate.model.mjs';


const EmailTemplateMerchantRelationSchema = sequelizeCon.define('email_template_merchant_relations', {
  emailTemplate_id: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  merchant_id: {
    type: DataTypes.INTEGER,
    trim: true,
  }
}, {
  timestamps: true,
  paranoid: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at',
});

export const EmailTemplateMerchantRelation = EmailTemplateMerchantRelationSchema;
EmailTemplateMerchantRelation.belongsTo(EmailTemplate, { foreignKey: 'emailTemplate_id' });



