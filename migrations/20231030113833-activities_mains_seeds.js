'use strict';

module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */
    return queryInterface.bulkInsert('automation_types', [
      {
        name: 'Contacts',
        created_at: new Date(),
      },
      {
        name: 'Leads',
        created_at: new Date(),
      },
      {
        name: 'Quotes',
        created_at: new Date(),
      },
      {
        name: 'Sales Orders',
        created_at: new Date(),
      },
      {
        name: 'Payments',
        created_at: new Date(),
      },
    ]);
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
