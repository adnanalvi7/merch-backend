/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
import { MerchantOrganization } from '../merchantOrganization/merchantOrganization.model.mjs';

const merchantOrganizationMemberSchema = sequelizeCon.define('merchant_organization_members', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    allowNull: false,
    primaryKey: true
  },
  merchantOrganizationId: {
    type: DataTypes.STRING,
    trim: true,
    field: "organization_id"
  },
  merchantCustomerId: {
    type: DataTypes.STRING,
    trim: true,
    field: "merchant_customer_id"
  }
}, {
  timestamps: true,
  paranoid: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at'
});

export const MerchantOrganizationMembers = merchantOrganizationMemberSchema;
MerchantOrganizationMembers.belongsTo(MerchantOrganization);
MerchantOrganization.hasMany(MerchantOrganizationMembers);
