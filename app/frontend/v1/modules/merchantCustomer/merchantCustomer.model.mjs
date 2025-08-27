/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
import { MerchantCustomerTags } from './merchantCustomerTags.model.mjs';
import { MerchantCustomerMainAddress } from './merchantCustomerMainAddress.model.mjs';
import { MerchantCustomerContacts } from './merchantCustomerContacts.model.mjs';
import { MerchantCustomerEmails } from './merchantCustomerEmails.model.mjs';
import { MerchantCustomerSocialLinks } from './merchantCustomerSocialLinks.model.mjs';
import { Language } from '../language/language.model.mjs';
import { FormContacts } from '../formContacts/formContacts.model.mjs';
import { ClientTypes } from '../clientTypes/clientTypes.model.mjs';
import { CustomerCustomFieldDatas } from './customerCustomFieldData.model.mjs';
import { MerchantCustomerSocialInfos } from './MerchantCustomerSocialInfos.model.mjs';
import { MerchantUser } from '../merchantUser/merchantUser.model.mjs';
import { Prices } from '../prices/prices.model.mjs';
import { MerchantOrganizationMembers } from '../merchantOrganization/merchantOrganizationMembers.model.mjs';

import { CustomerPackageFieldDatas } from './customerPackages.model.mjs';

const MerchantCustomerSchema = sequelizeCon.define('merchant_customers', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    allowNull: false,
    primaryKey: true
  },
  username: {
    type: DataTypes.STRING,
    trim: true,
  },
  firstname: {
    type: DataTypes.STRING,
    trim: true,
  },
  lastname: {
    type: DataTypes.STRING,
    trim: true,
  },
  profile_photo: {
    type: DataTypes.STRING,
    trim: true,
  },
  rating: {
    type: DataTypes.DOUBLE,
    trim: true,
  },
  agent: {
    type: DataTypes.STRING,
    trim: true
  },
  clientTypeId: {
    type: DataTypes.INTEGER,
    trim: true,
    field: "agent"
  },
  lead_status: {
    type: DataTypes.STRING,
    trim: true,
  },
  password: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  referral_link: {
    type: DataTypes.TEXT,
    trim: true,
  },
  birth_date: {
    type: DataTypes.DATE,
    trim: true,
  },
  gender: {
    type: DataTypes.TEXT,
    trim: true,
  },
  formContactId: {
    type: DataTypes.INTEGER,
    trim: true,
    field: "form_contact_id"
  },
  contact_title: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  remember_date: {
    type: DataTypes.DATE,
    trim: true,
  },
  languageId: {
    type: DataTypes.INTEGER,
    trim: true,
    field: "language_id"
  },
  pre_quote_id: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  pre_sale_id: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  price_id: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  contact_as_lead: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  send_mail_camp: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  industries_id: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  bus_industries_id: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  price: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  tax_id: {
    type: DataTypes.TEXT,
    trim: true,
  },
  status: {
    type: DataTypes.INTEGER,
    default: 1
  },
  created_by: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  name: {
    type: DataTypes.STRING,
    trim: true,
  },
  legal_name: {
    type: DataTypes.STRING,
    trim: true,
  },
  business_number: {
    type: DataTypes.STRING,
    trim: true,
  },
  description: {
    type: DataTypes.STRING,
    trim: true,
  },
  website: {
    type: DataTypes.STRING,
    trim: true,
  },
  about: {
    type: DataTypes.STRING,
    trim: true,
  },
  creation_date: {
    type: DataTypes.STRING,
    trim: true,
  },
  is_organization: {
    type: DataTypes.INTEGER,
    trim: true,
    field: "is_organization"
  },
  audience: {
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

MerchantCustomerSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [
    {
      'field': 'username',
      'type': 'string',
    }, {
      'field': '$merchant_customers.firstname$',
      'type': 'string',
    }, {
      'field': '$merchant_customers.lastname$',
      'type': 'string',
    }, {
      'field': '$merchantUser.fname$',
      'type': 'string',
    }, {
      'field': '$merchantUser.lname$',
      'type': 'string',
    }, {
      'field': '$merchantUser.username$',
      'type': 'string',
    }, {
      'field': '$merchantUser.email$',
      'type': 'string',
    }, {
      'field': '$merchant_customer_tags.name$',
      'type': 'string',
    }, {
      'field1': 'merchant_customers.firstname',
      'field2': 'merchant_customers.lastname',
      'type': 'join',
    }, {
      'field1': 'merchantUser.fname',
      'field2': 'merchantUser.lname',
      'type': 'join',
    }
  ];
  return fieldArr;
};

MerchantCustomerSchema.hasMany(MerchantCustomerTags)
MerchantCustomerSchema.hasMany(MerchantCustomerContacts)
MerchantCustomerSchema.hasMany(MerchantCustomerEmails)
MerchantCustomerSchema.hasMany(MerchantCustomerSocialLinks);
MerchantCustomerSchema.hasMany(MerchantCustomerSocialInfos);
MerchantCustomerSchema.hasMany(MerchantCustomerMainAddress);
MerchantCustomerSchema.hasMany(CustomerCustomFieldDatas);
MerchantCustomerSchema.hasMany(CustomerPackageFieldDatas)
MerchantCustomerSchema.belongsTo(MerchantUser, { as: 'merchantUser', foreignKey: 'agent' });
MerchantCustomerSchema.hasOne(MerchantOrganizationMembers);
export const MerchantCustomer = MerchantCustomerSchema;
MerchantCustomer.belongsTo(Language);
MerchantCustomer.belongsTo(Prices, {as: 'priceData', foreignKey: 'price_id'});
MerchantCustomer.belongsTo(FormContacts);
MerchantCustomer.belongsTo(ClientTypes);



