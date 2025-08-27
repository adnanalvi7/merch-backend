/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';


const MerchantLeadNoteActivitySchema = sequelizeCon.define('merchant_lead_note_activities', {
  title: {
    type: DataTypes.STRING,
    trim: true,
  },
  merchantId: {
    type: DataTypes.INTEGER,
    trim: true,
    field: 'merchant_id'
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

MerchantLeadNoteActivitySchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'title',
    'type': 'string',
  }
  ];
  return fieldArr;
};
export const MerchantLeadNoteActivity = MerchantLeadNoteActivitySchema;


