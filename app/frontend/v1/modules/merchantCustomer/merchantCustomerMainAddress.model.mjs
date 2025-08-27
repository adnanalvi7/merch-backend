/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
import { Country } from '../country/country.model.mjs';
import { State } from '../state/state.model.mjs';
const MerchantCustomerMainAddressSchema = sequelizeCon.define('merchant_customer_main_addresses', {
  merchantCustomerId: {
    type: DataTypes.UUID,
    trim: true,
    field: "customer_id"
  },
  title: {
    type: DataTypes.TEXT,
    trim: true,
  },
  countryId: {
    type: DataTypes.STRING,
    trim: true,
    field: "country"
  },
  formattedAddress: {
    type: DataTypes.STRING,
    trim: true,
  },
  state: {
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
  city: {
    type: DataTypes.STRING,
    default: 0
  },
  status: {
    type: DataTypes.INTEGER,
    default: 1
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

MerchantCustomerMainAddressSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'street_name',
    'type': 'string',
  }];
  return fieldArr;
};

export const MerchantCustomerMainAddress = MerchantCustomerMainAddressSchema;
MerchantCustomerMainAddress.belongsTo(Country);


MerchantCustomerMainAddress.belongsTo(Country, {as: 'CountryDetail', foreignKey:{
  name:"country",
}});

// MerchantCustomerMainAddress.belongsTo(State, {as: 'StateDetail', foreignKey:{
//   name:"State",
// }});


