'use strict';

module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Set id column from cities table as primary key.
     * Add city_id column to 'merchant_mailing_addresses',
.    * Define Relation between columns
     */
     queryInterface.addColumn(
      'tasks_statuses',
      'order',
      {
        type: Sequelize.INTEGER,
        allowNull: true
    }
    )
  }
};
