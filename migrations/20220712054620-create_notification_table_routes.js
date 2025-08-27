'use strict';
const data = require('../app/frontend/v1/modulesRights/notificationRights.json')

module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */

    
    return queryInterface.bulkInsert('merchant_app_modules', [{
      name: "Notification",
      description: "Notification",
      status: 1,
      slug: "notification",
      rights: JSON.stringify(data),
      created_at: new Date(),
      updated_at: new Date()
    }]);
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
  }
};
