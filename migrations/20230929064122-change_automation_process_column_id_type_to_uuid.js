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

        queryInterface.changeColumn('automation_processes', 'id', {
          type: Sequelize.UUID,
          defaultValue: Sequelize.UUIDV4
        }, {transaction: t}),

        queryInterface.changeColumn('automation_processes', 'automationId', {
          type: Sequelize.UUID,
          defaultValue: Sequelize.UUIDV4
        }, {transaction: t}),

        queryInterface.changeColumn('automation_processes', 'automation_trigger_id', {
          type: Sequelize.UUID,
          defaultValue: Sequelize.UUIDV4
        }, {transaction: t}),

        queryInterface.changeColumn('automation_processes', 'trigger_id', {
          type: Sequelize.UUID,
          defaultValue: Sequelize.UUIDV4
        }, {transaction: t}),

        queryInterface.addColumn('automation_processes', 'deal_state', {
          type: Sequelize.STRING,
        }, {transaction: t}),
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
