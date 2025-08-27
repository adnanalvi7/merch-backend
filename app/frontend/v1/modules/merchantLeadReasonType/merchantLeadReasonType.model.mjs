/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
import { MerchantLeadReason } from '../merchantLeadReason/merchantLeadReason.model.mjs';


const MerchantLeadReasonTypeSchema = sequelizeCon.define('merchant_lead_reason_types', {
  name: {
    type: DataTypes.STRING,
    trim: true,
  },
  description: {
    type: DataTypes.STRING,
    trim: true,
  },
  merchantId: {
    type: DataTypes.STRING,
    trim: true,
    field: 'merchant_id'
  },
  status: {
    type: DataTypes.STRING,
    trim: true,
  }
}, {
  timestamps: true,
  paranoid: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at'
});

MerchantLeadReasonTypeSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'name',
    'type': 'string',
  }
  ];
  return fieldArr;
};
export const MerchantLeadReasonType = MerchantLeadReasonTypeSchema;
MerchantLeadReasonType.hasMany(MerchantLeadReason);


