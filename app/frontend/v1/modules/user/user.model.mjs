/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import {MessageModule} from '../../common/utilities/commonErrMessage.mjs';
import {sequelizeCon} from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';
import {UserGroup} from '../userGroup/userGroup.model.mjs';

const UserSchema = sequelizeCon.define('users', {
  firstname: {
    type: DataTypes.STRING,
    required: [true, MessageModule.required('REQUIRED', 'COMMON', 'firstname')],
    trim: true,
    allowNull: false 
  },
  lastname: {
    type: DataTypes.STRING,
    required: [true, MessageModule.required('REQUIRED', 'COMMON', 'lastname')],
    trim: true,
    allowNull: false,   
  },
  email: {
    type: DataTypes.STRING,
    required: [true, MessageModule.required('REQUIRED', 'COMMON', 'email')],    
    trim: true,
    allowNull: false,
    unique: {
      args: true,
      msg: 'Email address already in use!'
    },
    validate: {
      isEmail:true
    },
  },   
  password: {
    type: DataTypes.STRING,
    arguments: [5],
  },
  profile_photo: {
    type: DataTypes.STRING,    
  },
  status: {
    type: DataTypes.STRING,  
    allowNull: false  
  },
  phone_number: {
    type: DataTypes.STRING, 
    required: [true, MessageModule.required('REQUIRED', 'COMMON','phone_number')],   
  },
  language: {
    type: DataTypes.STRING,
  },
  userType: {
    type: DataTypes.INTEGER,
    default: 1    
    // validate: password,
  },
}, {
    timestamps: true,
    paranoid: true,  
    deletedAt: 'deletedAt'
});

UserSchema.belongsTo(UserGroup);
UserSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
      'field': 'firstname',
      'type': 'string',
    },
    {
      'field': 'lastname',
      'type': 'string',
    },    
    {
      'field': 'email',
      'type': 'string',
    }
  ];
  return fieldArr;
};

export const User = UserSchema;

// (async () => {
//   await sequelize.sync();
//   const jane = await User.create({
//     username: 'janedoe',
//     birthday: new Date(1980, 6, 20)
//   });
//   console.log(jane.toJSON());
// })();

// (async () => {
//   await sequelizeCon.sync().then(result => {      
//     //console.log(result);
//   }).catch(err => {
//         console.log(err);
//   });
//   // Code here
// })();