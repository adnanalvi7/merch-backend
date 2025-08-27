/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';


const MerchantLeadReasonSchema = sequelizeCon.define('merchant_lead_reasons', {
  merchantLeadReasonTypeId: {
    type: DataTypes.STRING,
    trim: true,
    field: 'lead_reason_type_id'
  },
  reason: {
    type: DataTypes.STRING,
    trim: true,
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

MerchantLeadReasonSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'name',
    'type': 'string',
  }
  ];
  return fieldArr;
};
export const MerchantLeadReason = MerchantLeadReasonSchema;


