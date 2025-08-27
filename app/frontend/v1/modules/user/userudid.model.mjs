/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import {sequelizeCon} from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';

const UserUdidSchema = sequelizeCon.define('user_udid', {
  userId: {
    type: DataTypes.INTEGER,
  },
  udid: {
    type: DataTypes.STRING,
  },
  os: {
    type: DataTypes.STRING,
  },
  token: {
    type: DataTypes.STRING,
  },
  language: {
    type: DataTypes.STRING,
  }
}, {
    timestamps: true,
});

UserUdidSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
      'field': 'udid',
      'type': 'string',
    },
    {
      'field': 'token',
      'type': 'string',
    }
  ];
  return fieldArr;
};

export const UserUdid = UserUdidSchema;
/*
(async () => {
  await sequelizeCon.sync().then(result => {
    console.log(result);
    }).catch(err => {
        console.log(err);
    });
  // Code here
})();
*/