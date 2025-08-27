'use strict';
const data = require('../app/frontend/v1/modulesRights/customerCustomValuesRights.json')

module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */

    return queryInterface.bulkInsert('merchant_app_modules', [{
      name:'CustomValues',
      description: 'CustomValues',
      status: 1,
      slug:'customvalues',
      rights: JSON.stringify(data),
      created_at: new Date(),
      updated_at:new Date()

    }])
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
    })
  }
};
