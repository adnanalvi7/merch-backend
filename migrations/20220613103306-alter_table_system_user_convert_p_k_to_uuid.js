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
        queryInterface.changeColumn('merchant_team_users', 'userId', {
          type: Sequelize.UUID,
          defaultValue: Sequelize.UUIDV4
        }, {transaction: t}),

        queryInterface.changeColumn('merchant_user_contact_numbers', 'user_id', {
          type: Sequelize.UUID,
          defaultValue: Sequelize.UUIDV4
        }, {transaction: t})

      ])
    });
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
