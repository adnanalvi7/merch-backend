/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';

const FormContactsSchema = sequelizeCon.define('form_contacts', {
  name: {
    type: DataTypes.STRING,
    trim: true,
  },
  color: {
    type: DataTypes.STRING,
    trim: true,
  },
  label: {
    type: DataTypes.STRING,
    trim: true,
  },
  title: {
    type: DataTypes.STRING,
    trim: true,
  },
  module_name: {
    type: DataTypes.STRING,
    trim: true,
  },

  merchantId: {
    type: DataTypes.INTEGER,
    trim: true,
    field: 'merchant_id'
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

FormContactsSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'name',
    'type': 'string',
  }
  ];
  return fieldArr;
};

export const FormContacts = FormContactsSchema;

