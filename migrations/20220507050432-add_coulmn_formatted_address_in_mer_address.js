'use strict';

module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */

    queryInterface.addColumn(
      'merchant_user_main_addresses',
      'formattedAddress',
      {
        type: Sequelize.STRING,
        allowNull: true
      }
    )
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */

    await queryInterface.removeColumn(
      'merchant_user_main_addresses',
      'formattedAddress'
    )
  }
};
