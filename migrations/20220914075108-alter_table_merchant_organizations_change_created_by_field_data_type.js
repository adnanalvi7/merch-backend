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
        queryInterface.changeColumn('merchant_organizations', 'created_by', {
          type: Sequelize.STRING
        }, { transaction: t })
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

     return queryInterface.sequelize.transaction(t => {
      return Promise.all([
        queryInterface.changeColumn('merchant_organizations', 'created_by', {
          type: Sequelize.INTEGER
        }, { transaction: t })
      ]);
    });
  }
};
