/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
import { PhoneCode } from '../phoneCode/phonecode.model.mjs';

const MerchantUserContactSchema = sequelizeCon.define('merchant_user_contact_numbers', {
  merchantUserId: {
    type: DataTypes.UUID,
    trim: true,
    field: 'user_id'
  },
  country_code: {
    type: DataTypes.STRING,
    trim: true,
  },
  phoneCodeId: {
    type: DataTypes.STRING,
    trim: true,
    field: 'country_code'
  },
  mobile_number: {
    type: DataTypes.STRING,
    trim: true,
  },
  name: {
    type: DataTypes.STRING,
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

MerchantUserContactSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'userId',
    'type': 'string',
  }
  ];
  return fieldArr;
};
export const MerchantUserContact = MerchantUserContactSchema;
MerchantUserContact.belongsTo(PhoneCode);

