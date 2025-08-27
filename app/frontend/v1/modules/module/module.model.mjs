import {MessageModule} from '../../common/utilities/commonErrMessage.mjs';
import {sequelizeCon} from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';

const ModuleSchema = sequelizeCon.define('merchant_app_modules', 
  {
    // Model attributes are defined here
    name: {
      type: DataTypes.STRING,
      required: [true, MessageModule.required('REQUIRED', 'COMMON', 'name')],
      trim: true,
      //validate: nameValidator,
    },
    description: {
      type: DataTypes.STRING,
    },
    status: {
      type: DataTypes.INTEGER,
      default: 1,
    },
    slug: {
      type: DataTypes.STRING,
    },    
    rights: {
      type: DataTypes.TEXT,
    }      
  }, 
  {    
    timestamps: true,
    paranoid: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    deletedAt: 'deleted_at'
  }
  // Other model options go here
);

ModuleSchema['getSearchoOnFiled'] = () => {
  const fieldArr = [{
      'field': 'name',
      'type': 'string',
    },
    {
      'field': 'description',
      'type': 'string',
    },
  ];
  return fieldArr;
};
export const Module = ModuleSchema;