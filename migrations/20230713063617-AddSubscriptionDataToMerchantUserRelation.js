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
        queryInterface.addColumn('merchant_user_relations', 'stripe_subscription_data', {
          type: Sequelize.STRING,
        }, { transaction: t }),

        queryInterface.addColumn('merchant_addons', 'stripe_subscription_data', {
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
      await queryInterface.removeColumn('merchant_user_relations', 'stripe_subscription_data');
      await queryInterface.removeColumn('merchant_addons', 'stripe_subscription_data');
      return Promise.resolve();
    } catch (e) {
      return Promise.reject(e);
    }
  }
};