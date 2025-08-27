'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */
    return queryInterface.bulkInsert('custom_cost_measurment_symbols', [{
      name: 'KG',
      createdAt: new Date(),
      updatedAt: new Date()
    }, {
      name: 'ML',
      createdAt: new Date(),
      updatedAt: new Date()
    }, {
      name: 'PCS',
      createdAt: new Date(),
      updatedAt: new Date()
    }
    ]);
  },

  async down(queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     */
    return queryInterface.dropTable('custom_cost_measurment_symbols');
  }
};
