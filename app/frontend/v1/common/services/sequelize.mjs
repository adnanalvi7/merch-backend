import Sequelize from 'sequelize';
import config from '../../../../../config/database.config.js';

export const sequelizeCon = new Sequelize(
       config.dbConfig.db_name,
       config.dbConfig.db_user,
       config.dbConfig.db_pass,
     {
       host: config.dbConfig.db_host,
       port: Number(config.dbConfig.db_port),
       dialect: 'mysql'
      }
    );
