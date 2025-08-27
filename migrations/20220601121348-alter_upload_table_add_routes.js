'use strict';
const data = require('../app/frontend/v1/modulesRights/merchantUploadFile.json')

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
        slug: 'merchantuploadfile',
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
      slug: 'merchantuploadfile',
    })
  }
};
