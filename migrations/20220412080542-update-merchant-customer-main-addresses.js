'use strict';

module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */
     await queryInterface.changeColumn('merchant_customer_main_addresses', 'country', {
      type:Sequelize.STRING,
      allowNull: true
    });
    return queryInterface.changeColumn('merchant_customer_main_addresses', 'state', {
      type:Sequelize.STRING,
      allowNull: true
    });
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
     await queryInterface.changeColumn('merchant_customer_main_addresses', 'country', {
      type:Sequelize.INTEGER,
      allowNull: true
    });
    return queryInterface.changeColumn('merchant_customer_main_addresses', 'state', {
      type:Sequelize.INTEGER,
      allowNull: true
    });
  }
};
