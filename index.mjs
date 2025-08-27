'use strict';
/**
SERVER MAIN FILE
**/
process.env.NODE_ENV = process.env.NODE_ENV || process.env.NODE_DEV;
// Import Modules
import App from './app.mjs';
console.log(process.env.DB_HOST,'DB_HOST')
// console.log(this.mysqlUrl.database,this.mysqlUrl.username,this.mysqlUrl.password,'DB CREDENTIAL')
new App();