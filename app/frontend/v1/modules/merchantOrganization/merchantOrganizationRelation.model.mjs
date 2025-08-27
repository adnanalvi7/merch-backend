/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
import { Merchant } from '../merchant/merchant.model.mjs';
import { MerchantOrganization } from './merchantOrganization.model.mjs';
import { MerchantCustomer } from '../merchantCustomer/merchantCustomer.model.mjs';
import { MerchantCustomerRelation } from '../merchantCustomer/merchantCustomerRelation.model.mjs';
import { MerchantRole } from '../merchantRole/merchantRole.model.mjs';


const MerchantOrganizationRelationSchema = sequelizeCon.define('merchant_organization_relations', {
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
  merchantId: {
    type: DataTypes.INTEGER,
    trim: true,
    field: "merchant_id"
  },
  status: {
    type: DataTypes.INTEGER,
    trim: true,
    default: 1
  },
  org_number: {
    type: DataTypes.STRING,
    trim: true,
    default: 1
  }
}, {
  timestamps: true,
  paranoid: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at'
});

MerchantOrganizationRelationSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'customer_id',
    'type': 'string',
  }
  ];
  return fieldArr;
};

export const MerchantOrganizationRelation = MerchantOrganizationRelationSchema;
Merchant.belongsToMany(MerchantOrganization, { through: MerchantOrganizationRelation });
MerchantOrganization.belongsToMany(MerchantCustomer, { through: MerchantCustomerRelation });
MerchantCustomer.belongsToMany(MerchantRole, { through: MerchantCustomerRelation });
MerchantOrganization.hasMany(MerchantOrganizationRelation);
