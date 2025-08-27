'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */

    try {
      queryInterface.addColumn('merchant_organization_main_addresses', 'city', {
        type: Sequelize.STRING
      });

      queryInterface.addColumn('merchant_organization_main_addresses', 'formattedAddress', {
        type: Sequelize.STRING
      });
      return Promise.resolve();
    } catch (e) {
      return Promise.reject(e);
    }
  },

  async down(queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */

    try {
      await queryInterface.removeColumn('merchant_organization_main_addresses', 'city');
      await queryInterface.removeColumn('merchant_organization_main_addresses', 'formattedAddress');
      return Promise.resolve();
    } catch (e) {
      return Promise.reject(e);
    }
  }
};
