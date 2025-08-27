/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';

const IndustrySchema = sequelizeCon.define('industries', {
  name: {
    type: DataTypes.STRING,
    required: [true, MessageModule.required('REQUIRED', 'COMMON', 'name')],
    trim: true,
  },
  status: {
    type: DataTypes.INTEGER,
    default: 1
  },
  isDefault: {
    type: DataTypes.BOOLEAN,
    default: 0
  },
}, {
  timestamps: true,
  paranoid: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at'
});

IndustrySchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'userId',
    'type': 'string',
  }
  ];
  return fieldArr;
};

export const Industry = IndustrySchema;
