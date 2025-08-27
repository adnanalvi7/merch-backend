/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
import { MerchantLeadNoteActivity } from '../merchantLeadNoteActivity/merchantLeadNoteActivity.model.mjs';
import { MerchantCustomer } from '../merchantCustomer/merchantCustomer.model.mjs';


const MerchantLeadNotesSchema = sequelizeCon.define('merchant_lead_notes', {
  merchantCustomerId: {
    type: DataTypes.INTEGER,
    trim: true,
    field: 'customer_id'
  },
  merchantCustomerLeadId: {
    type: DataTypes.INTEGER,
    trim: true,
    field: 'lead_id'
  },
  icon: {
    type: DataTypes.STRING,
    trim: true
  },
  merchantLeadNoteActivityId: {
    type: DataTypes.INTEGER,
    trim: true,
    field: 'note_activity_id'
  },
  note: {
    type: DataTypes.STRING,
    trim: true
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

MerchantLeadNotesSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'name',
    'type': 'string',
  }
  ];
  return fieldArr;
};
export const MerchantLeadNotes = MerchantLeadNotesSchema;
MerchantLeadNotes.belongsTo(MerchantLeadNoteActivity)
MerchantLeadNotes.belongsTo(MerchantCustomer)

