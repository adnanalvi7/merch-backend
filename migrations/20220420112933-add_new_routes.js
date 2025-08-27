'use strict';
const fs = require('fs')
const data = require('../app/frontend/v1/modulesRights/merchantUserRights.json')
module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */
    return queryInterface.bulkUpdate('merchant_app_modules', {
      rights: data,
    }, {
      slug: 'merchantuser',
    })
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
    return queryInterface.bulkUpdate('merchant_app_modules', {
      rights: '',
    }, {
      slug: 'merchantuser',
    },)
  }
};
