/* eslint-disable no-invalid-this */
/* eslint-disable max-len */
import { MessageModule } from '../../common/utilities/commonErrMessage.mjs';
import { sequelizeCon } from '../../common/services/sequelize.mjs';
import DataTypes from 'sequelize';

const MerchantDomainSettingsSchema = sequelizeCon.define('merchant_domain_settings', {
    merchantId: {
        type: DataTypes.INTEGER,
        trim: true,
    },
    type: {
        type: DataTypes.STRING,
        trim: true,
    },
    hostname: {
        type: DataTypes.STRING,
        trim: true,
    },
    destination: {
        type: DataTypes.STRING,
        trim: true,
    },
    domain_status: {
        type: DataTypes.STRING,
        trim: true,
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

MerchantDomainSettingsSchema['getSearchoOnFiled'] = () => {
    const fieldArr = [{
            'field': 'hostname',
            'type': 'string',
        },
        {
            'field': 'destination',
            'type': 'string',
        },
        {
            'field': 'domain_status',
            'type': 'string',
        },
        {
            'field': 'type',
            'type': 'string',
        },
    ];
    return fieldArr;
};
export const MerchantDomainSettings = MerchantDomainSettingsSchema;