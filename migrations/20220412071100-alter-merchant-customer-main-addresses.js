'use strict';

module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Set id column from cities table as primary key.
     * Add city_id column to 'merchant_mailing_addresses',
.    * Define Relation between columns
     */
    await queryInterface.addColumn(
    'merchant_customer_main_addresses',
    'city',
    {
    type: Sequelize.STRING,
    allowNull: true
    }
    )
     await queryInterface.renameColumn('merchant_customer_main_addresses','country_id','country')
     return queryInterface.renameColumn('merchant_customer_main_addresses','state_id','state')

  },

  async down (queryInterface, Sequelize) {
    await queryInterface.renameColumn('merchant_customer_main_addresses','country','country_id')
    return queryInterface.renameColumn('merchant_customer_main_addresses','state','state_id')


  }
};