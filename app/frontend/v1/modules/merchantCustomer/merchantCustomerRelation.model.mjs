/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
import { Merchant } from '../merchant/merchant.model.mjs';
import { MerchantCustomer } from './merchantCustomer.model.mjs';
import { MerchantOrganization } from '../merchantOrganization/merchantOrganization.model.mjs';
import { MerchantRole } from '../merchantRole/merchantRole.model.mjs';


const MerchantCustomerRelationSchema = sequelizeCon.define('merchant_customers_relations', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    allowNull: false,
    primaryKey: true
  },
  merchantCustomerId: {
    type: DataTypes.INTEGER,
    trim: true,
    field: "customer_id"
  },
  merchantId: {
    type: DataTypes.INTEGER,
    trim: true,
    field: "merchant_id"
  },
  merchantOrganizationId: {
    type: DataTypes.UUID,
    trim: true,
    field: "organization_id"
  },
  roleId: {
    type: DataTypes.UUID,
    trim: true,
    field: 'role_id'
  },
  merchantRoleId: {
    type: DataTypes.UUID,
    trim: true,
    field: 'role_id'
  },
  customerNumber: {
    type: DataTypes.INTEGER,
    trim: true,
    field: 'customer_number'
  },
  created_by: {
    type: DataTypes.INTEGER,
    trim: true,
  }
}, {
  timestamps: true,
  paranoid: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at'
});

MerchantCustomerRelationSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'customer_id',
    'type': 'string',
  }
  ];
  return fieldArr;
};

export const MerchantCustomerRelation = MerchantCustomerRelationSchema;
MerchantCustomerRelation.belongsTo(Merchant);
MerchantCustomerRelation.belongsTo(MerchantCustomer);
MerchantCustomerRelation.belongsTo(MerchantOrganization);
MerchantCustomerRelation.belongsTo(MerchantRole);

