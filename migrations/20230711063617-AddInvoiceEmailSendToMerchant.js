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
        queryInterface.addColumn('merchants', 'invoice_email_sent', {
          type: Sequelize.STRING,
        }, { transaction: t }),
      ]);
    })
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
    try {
      await queryInterface.removeColumn('merchants', 'invoice_email_sent');
      return Promise.resolve();
    } catch (e) {
      return Promise.reject(e);
    }
  }
};
