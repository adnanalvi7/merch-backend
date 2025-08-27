'use strict';

module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add Order in the phone number
     *
     */
    queryInterface.addColumn(
      'merchant_customer_contacts',
      'order',
      {
        type: Sequelize.INTEGER,
        allowNull: true,
        default: 0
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
  }
};
