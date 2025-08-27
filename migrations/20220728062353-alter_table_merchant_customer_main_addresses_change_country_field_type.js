'use strict';

module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */
    
    return queryInterface.sequelize.transaction(t => {
      return Promise.all([
        queryInterface.changeColumn('merchant_organization_main_addresses', 'country', {
          type: Sequelize.STRING
        }, { transaction: t }),

        queryInterface.addColumn('merchant_organization_main_addresses', 'timezone', {
          type: Sequelize.STRING
        }, { transaction: t }),

        queryInterface.addColumn('merchant_organization_main_addresses', 'state', {
          type: Sequelize.STRING
        }, { transaction: t }),
      ]);
    });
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
