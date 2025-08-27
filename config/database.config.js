/**
 *
 * FileName :: database.config.js
 * Purpose :: Database level configuration here.
 *
 */
require('dotenv').config()
module.exports = {
  dbConfig: {
    db_name:process.env.DB_NAME,
    db_host:process.env.DB_HOST,
    db_port:process.env.DB_PORT,
    db_user:process.env.DB_USER,
    db_pass:process.env.DB_PASS
  },
};
