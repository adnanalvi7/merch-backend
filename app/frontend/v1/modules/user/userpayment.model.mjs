/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import {sequelizeCon} from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
import {User} from '../user/user.model.mjs';
import {Package} from '../package/package.model.mjs';

const UserPaymentSchema = sequelizeCon.define('user_package_transactions', {
  userId: {
    type: DataTypes.INTEGER,    
  },
  packageId: {
    type: DataTypes.INTEGER,
  },
  in_app_google_token: {
    type: DataTypes.STRING,    
  },  
  in_app_token: {
    type: DataTypes.STRING,
  },  
  payment_info: {
    type: DataTypes.STRING,    
  },
  package_price: {
    type: DataTypes.INTEGER,
  },
  duration: {
    type: DataTypes.STRING,
  },
  package_start_date:{
    type: DataTypes.DATE,
  },
  package_end_date:{
    type: DataTypes.DATE,
  },
  status: {
    type: DataTypes.INTEGER,
    default: 1,
  },
  type: {
    type: DataTypes.INTEGER,
    default: 1,
  },
}, {
    timestamps: true,   
});

UserPaymentSchema.belongsTo(User);
UserPaymentSchema.belongsTo(Package);
UserPaymentSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
      'field': 'in_app_google_token',
      'type': 'string',
    }
  ];
  return fieldArr;
};

export const UserPayment = UserPaymentSchema;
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