/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
import { Country } from '../country/country.model.mjs';
import { State } from '../state/state.model.mjs';
const MerchantUserMainAddressSchema = sequelizeCon.define('merchant_user_main_addresses', {
  merchantUserId: {
    type: DataTypes.UUID,
    trim: true,
    field: "merchant_user_id"
  },
  merchant_invite_user_id: {
    type: DataTypes.UUID,
    trim: true,
    field: "merchant_invite_user_id"
  },
  title: {
    type: DataTypes.TEXT,
    trim: true,
  },
  /*countryId: {
    type: DataTypes.INTEGER,
    trim: true,
    field: 'country_id'
  },
  stateId: {
    type: DataTypes.INTEGER,
    trim: true,
    field: "state_id"
  },*/
  country: {
    type: DataTypes.STRING,
    trim: true,
    field: 'country'
  },
  state: {
    type: DataTypes.STRING,
    trim: true,
    field: "state"
  },
  city_name: {
    type: DataTypes.STRING,
    trim: true,
  },
  postal_code: {
    type: DataTypes.STRING,
    trim: true,
  },
  street_name: {
    type: DataTypes.STRING,
    trim: true,
  },
  house_number: {
    type: DataTypes.STRING,
    trim: true,
  },
  interior_number: {
    type: DataTypes.STRING,
    trim: true,
  },
  default_address: {
    type: DataTypes.INTEGER,
    default: 0
  },
  additional_add_show: {
    type: DataTypes.INTEGER,
    default: 0
  },
  status: {
    type: DataTypes.INTEGER,
    default: 1
  },
  created_by: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  formattedAddress: {
    type: DataTypes.STRING,
    trim: true,
    default:null
  },
  city: {
    type: DataTypes.VIRTUAL,
    get() {
      return `${this.city_name}`;
    },
  }	
}, {
  timestamps: true,
  paranoid: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at'
});

MerchantUserMainAddressSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'street_name',
    'type': 'string',
  }];
  return fieldArr;
};


export const MerchantUserMainAddress = MerchantUserMainAddressSchema;
/*MerchantUserMainAddress.belongsTo(Country)
MerchantUserMainAddress.belongsTo(State)*/


