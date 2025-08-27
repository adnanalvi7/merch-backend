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
        queryInterface.addColumn('automation_processes', 'automation_trigger_id', {
          type: Sequelize.UUID,
          defaultValue: Sequelize.UUIDV4,
        }, { transaction: t }),

        queryInterface.addColumn('automation_processes', 'trigger_title', {
          type: Sequelize.STRING,
        }, { transaction: t }),

        queryInterface.addColumn('automation_processes', 'trigger_name', {
          type: Sequelize.STRING,
        }, { transaction: t }),

        queryInterface.addColumn('automation_processes', 'stage', {
          type: Sequelize.STRING,
        }, { transaction: t }),

        queryInterface.addColumn('automation_processes', 'tag', {
          type: Sequelize.STRING,
        }, { transaction: t }),

        queryInterface.addColumn('automation_processes', 'member', {
          type: Sequelize.STRING,
        }, { transaction: t }),

        queryInterface.addColumn('automation_processes', 'value', {
          type: Sequelize.STRING,
        }, { transaction: t }),

        queryInterface.addColumn('automation_processes', 'symbol', {
          type: Sequelize.STRING,
        }, { transaction: t }),

        queryInterface.addColumn('automation_processes', 'day', {
          type: Sequelize.STRING,
        }, { transaction: t }),

        queryInterface.addColumn('automation_processes', 'date', {
          type: Sequelize.STRING,
        }, { transaction: t }),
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
  }
};
