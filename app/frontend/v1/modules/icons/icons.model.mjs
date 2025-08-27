/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';

const IconsSchema = sequelizeCon.define('icons', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true
  },
  icon: {
    type: DataTypes.STRING,
  },
  status:{
    type: DataTypes.INTEGER,
    default: 1,
  }, 
}, {
  timestamps: true,
  paranoid: true,
});

IconsSchema['getSearchoOnFiled'] = () => {
    const fieldArr = [{
        'field': 'type_title',
        'type': 'string',
      }
    ];
    return fieldArr;
  };
export const Icons = IconsSchema;
// Goal.belongsToMany(MerchantUser, { through: GoalUser });
