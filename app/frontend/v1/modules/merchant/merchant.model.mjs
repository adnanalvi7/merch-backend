/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
import { MerchantDetails } from './merchantDetails.model.mjs';
import { MerchantContact } from './merchantContacts.model.mjs';
// import { Plan } from '../plan/plan.model.mjs';
import { PlanPrice } from '../plan/planprice.model.mjs';
import { MerchantAddon } from '../merchant/merchantAddon.model.mjs';
import { MerchantSocialLink } from './merchantSocialLink.model.mjs';
import { Addon } from '../addon/addon.model.mjs';
import { MerchantInviteUsers } from './merchantInviteUsers.model.mjs';
import { MerchantDomainSettings } from './merchantDomainSettings.model.mjs';
import { Industry } from '../industry/industry.model.mjs';
import { MerchantClauses } from './merchantClauses.model.mjs';
import { MerchantCurrency } from './merchantCurrency.model.mjs';
import { MerchantDocuments } from './merchantDocuments.model.mjs';
import { MerchantDefaultCurrency } from './merchantDefaultCurrency.model.mjs';
import { MerchantCustomCosts } from './merchantCustomCosts.model.mjs';
import { MerchantBillingAddress } from './merchantBillingAddress.model.mjs';
import { MerchantMailingAddress } from './merchantMailingAddress.model.mjs';
import { MerchantDNS } from './merchantDNS.model.mjs';

const MerchantSchema = sequelizeCon.define('merchants', {
  business_name: {
    type: DataTypes.STRING,
    trim: true,
  },
  commercial_name: {
    type: DataTypes.STRING,
    trim: true,
  },
  industryId: {
    type: DataTypes.INTEGER,
    trim: true,
    field: 'industry_id'
  },
  sale_tax_id: {
    type: DataTypes.STRING,
    trim: true,
  },
  profile_photo: {
    type: DataTypes.STRING,
    trim: true,
  },
  cover_img: {
    type: DataTypes.STRING,
    trim: true,
  },
  website_url: {
    type: DataTypes.STRING,
    trim: true,
  },
  created_by: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  stripeCustomerId: {
    type: DataTypes.STRING,
    trim: true,
    field: 'stripe_customer_id'
  },
  stripeSubscriptionId: {
    type: DataTypes.STRING,
    trim: true,
    field: 'stripe_subscription_id'
  },
  url: {
    type: DataTypes.STRING,
    trim: true,
    unique: true,
  },
  planPriceId: {
    type: DataTypes.STRING,
    trim: true,
  },
  coupon: {
    type: DataTypes.STRING,
    trim: true,
  },
  referralLink: {
    type: DataTypes.STRING,
    trim: true,
    field: 'referral_link'
  },
  onboarding: {
    type: DataTypes.INTEGER,
    trim: true,
    default: 0
  },
  mode_of_payment: {
    type: DataTypes.INTEGER,
    default: 1
  },
  plan_end_date: {
    type: DataTypes.DATE,
    trim: true
  },
  trial_end_date: {
    type: DataTypes.DATE,
    trim: true
  },
  plan_start_date: {
    type: DataTypes.DATE,
    trim: true
  },
  referral_refer: {
    type: DataTypes.STRING,
    trim: true
  },
  close_question_data: {
    type: DataTypes.STRING,
    trim: true
  },
  close_contact_osmos: {
    type: DataTypes.STRING,
    trim: true
  },
  osmos_access_level: {
    type: DataTypes.INTEGER,
  },
  osmos_access_token: {
    type: DataTypes.STRING,
    trim: true
  },
  pay_as_you_go_counter: {
    type: DataTypes.STRING,
    trim: true
  },
  invoice_email_sent: {
    type: DataTypes.STRING,
    trim: true
  },
  visited_modules: {
    type: DataTypes.STRING,
    trim: true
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

MerchantSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'userId',
    'type': 'string',
  }];
  return fieldArr;
};
export const Merchant = MerchantSchema;

Merchant.hasMany(MerchantDetails);
Merchant.hasMany(MerchantDomainSettings);
Merchant.hasMany(MerchantContact);
Merchant.hasMany(MerchantInviteUsers);
Merchant.hasMany(MerchantSocialLink);
Merchant.hasMany(MerchantClauses);
Merchant.hasMany(MerchantCurrency);
Merchant.hasMany(MerchantDefaultCurrency);
Merchant.hasMany(MerchantDocuments);
Merchant.hasMany(MerchantCustomCosts);
Merchant.hasMany(MerchantDNS);
Merchant.belongsTo(PlanPrice);
Merchant.belongsTo(Industry);
Merchant.hasMany(MerchantBillingAddress);
Merchant.hasMany(MerchantMailingAddress);
Merchant.belongsToMany(Addon, { through: MerchantAddon });

