/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';


const MerchantDealStageSchema = sequelizeCon.define('merchant_deal_stages', {
  merchantDealTypeId: {
    type: DataTypes.STRING,
    trim: true,
    field: 'deal_type_id'
  },
  name: {
    type: DataTypes.STRING,
    trim: true,
  },
  color: {
    type: DataTypes.STRING,
    trim: true,
  },
  order: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  status: {
    type: DataTypes.STRING,
    trim: true,
  },
  merchant_id: {
    type: DataTypes.UUID,
  }
}, {
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at'
});

MerchantDealStageSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'name',
    'type': 'string',
  }
  ];
  return fieldArr;
};
export const MerchantDealStage = MerchantDealStageSchema;


