'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */

    await queryInterface.removeConstraint(
      'merchant_user_main_addresses',
      'merchant_user_main_addresses_ibfk_1'
    );

    return queryInterface.sequelize.transaction(t => {
      return Promise.all([
        queryInterface.changeColumn('merchant_user_main_addresses', 'merchant_user_id', {
          type: Sequelize.UUID,
          defaultValue: Sequelize.UUIDV4
        }, { transaction: t }),
      ])
    });
  },

  async down(queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
  }
};
