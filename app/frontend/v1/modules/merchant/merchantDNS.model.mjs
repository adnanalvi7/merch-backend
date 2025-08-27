/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';

const MerchantDNSSchema = sequelizeCon.define('merchant_dns_settings', {
  merchantId: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  name: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  status: {
    type: DataTypes.INTEGER,
    default: 1
  },
}, {
  timestamps: true,
  paranoid: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at'
});

MerchantDNSSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'currencyId',
    'type': 'string',
  }
  ];
  return fieldArr;
};
export const MerchantDNS = MerchantDNSSchema;

