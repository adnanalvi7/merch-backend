/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';

const MerchantDocumentsSchema = sequelizeCon.define('merchant_documents', {
  merchantId: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  document: {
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

MerchantDocumentsSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'document',
    'type': 'string',
  }
  ];
  return fieldArr;
};

export const MerchantDocuments = MerchantDocumentsSchema;
