/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import {MessageModule} from '../../common/utilities/commonErrMessage.mjs';
import {sequelizeCon} from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';

const TimeZoneSchema = sequelizeCon.define('timezones', {
  timezone: {
    type: DataTypes.STRING,    
    trim: true,
  },
  offset: {
    type: DataTypes.STRING,    
    trim: true,
  },
  diff_from_gtm: {
    type: DataTypes.STRING,    
    trim: true,
  },
  status: {
    type: DataTypes.INTEGER,
    trim: true,
  },
}, {
    timestamps: true,
    paranoid: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    deletedAt: 'deleted_at'
});

TimeZoneSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
      'field': 'timezone',
      'type': 'string',
    },{
      'field': 'offset',
      'type': 'string',
    }
  ];
  return fieldArr;
};

export const TimeZone = TimeZoneSchema;