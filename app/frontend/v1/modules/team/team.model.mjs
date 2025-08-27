/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';


const MerchantTeamSchema = sequelizeCon.define('merchant_teams', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    allowNull: false,
    primaryKey: true
  },
  userId: {
    type: DataTypes.INTEGER,
    trim: true,
    field: 'user_id',
  },
  name: {
    type: DataTypes.STRING,
    required: [true, MessageModule.required('REQUIRED', 'COMMON', 'name')],
    trim: true,
  },
  description: {
    type: DataTypes.STRING,
    trim: true,
  },
  team_logo: {
    type: DataTypes.STRING,
    trim: true,
  },
  deactiveDate: {
    type: DataTypes.STRING,
    trim: true,
  },
  merchantUserId: {
    type: DataTypes.INTEGER,
    trim: true,
    field: 'manager'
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

MerchantTeamSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
    'field': 'name',
    'type': 'string',
  }
  ];
  return fieldArr;
};

export const MerchantTeam = MerchantTeamSchema;

