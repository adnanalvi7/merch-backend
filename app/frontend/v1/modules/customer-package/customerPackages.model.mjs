/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';


const CustomerPackagesDatasSchema = sequelizeCon.define('lead_form_packages', {
  id: {
    type: DataTypes.UUID,
    trim: true,
    field: "id",
    defaultValue: DataTypes.UUIDV4,
    allowNull: false,
    primaryKey: true
  },
  merchantCustomerId: {
    type: DataTypes.UUID,
    trim: true,
    field: "customer_id",
  },
  title: {
    type: DataTypes.STRING,
    trim: true,
  },
  description: {
    type: DataTypes.STRING,
    trim: true,
  },
  url: {
    type: DataTypes.STRING,
    trim: true,
  },
  price: {
    type: DataTypes.INTEGER,
    trim: true,
  },
  package_label: {
    type: DataTypes.STRING,
    trim: true,
  },
  // created_by: {
  //   type: DataTypes.INTEGER,
  //   trim: true,
  // }
}, {
  timestamps: true,
  paranoid: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at'
});

// CustomerPackagesDatasSchema['getSearchoOnFiled'] = () => {
//   const fieldArr = [{
//     'field': 'name',
//     'type': 'string',
//   }
//   ];
//   return fieldArr;
// };

export const CustomerPackageFieldDatas = CustomerPackagesDatasSchema;





