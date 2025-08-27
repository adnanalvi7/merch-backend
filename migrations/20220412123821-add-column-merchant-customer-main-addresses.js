'use strict';

module.exports = {
  async up (queryInterface, Sequelize) {
    return queryInterface.addColumn(
      'merchant_customer_main_addresses',
      'formattedAddress',
      {
      type: Sequelize.STRING,
      allowNull: true
      }
      )
      
  },

  async down (queryInterface, Sequelize) {
   return queryInterface.removeColumn('merchant_customer_main_addresses', 'formattedAddress')

  }
};
