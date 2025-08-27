'use strict';

module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Set id column from cities table as primary key.
     * Add city_id column to 'merchant_mailing_addresses',
.    * Define Relation between columns
     */
     await queryInterface.renameColumn('merchant_mailing_addresses','country_id','country')
     await queryInterface.renameColumn('merchant_mailing_addresses','city_name','city')
     return queryInterface.renameColumn('merchant_mailing_addresses','state_id','state')

  },

  async down (queryInterface, Sequelize) {
    await queryInterface.renameColumn('merchant_mailing_addresses','country','country_id')
    await queryInterface.renameColumn('merchant_mailing_addresses','state','state_id')
    return queryInterface.renameColumn('merchant_mailing_addresses','city','city_name')


  }
};
