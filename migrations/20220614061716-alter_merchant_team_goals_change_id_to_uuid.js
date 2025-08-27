'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */

    return queryInterface.sequelize.transaction(t => {
      return Promise.all([
        queryInterface.changeColumn('merchant_teams', 'id', {
          type: Sequelize.UUID
        }, { transaction: t }),

        queryInterface.changeColumn('goals_teams', 'team_id', {
          type: Sequelize.UUID
        }, { transaction: t }),

        queryInterface.changeColumn('merchant_team_users', 'merchantTeamId', {
          type: Sequelize.UUID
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
