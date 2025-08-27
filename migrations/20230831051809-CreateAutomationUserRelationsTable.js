'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */
    queryInterface.createTable(
      'automation_user_relations',
      {
        id: {
          type: Sequelize.UUID,
          defaultValue: Sequelize.UUIDV4,
          primaryKey: true
        },
        merchant_Id: {
          type: Sequelize.UUID,
          allowNull: true
        },
        automation_id: {
          type: Sequelize.UUID,
          allowNull: true
        },
        team_id: {
          type: Sequelize.UUID,
          allowNull: true
        },
        user_id: {
          type: Sequelize.UUID,
          allowNull: true
        },
        status: {
          type: Sequelize.INTEGER,
          allowNull: true,
          defaultValue: 1
        },
        number_of_runs: {
          type: Sequelize.INTEGER,
          allowNull: true
        },
        last_run_time: {
          type: Sequelize.DATE,
          allowNull: true
        },
        created_at: {
          type: Sequelize.DATE
        },
        updated_at: {
          type: Sequelize.DATE
        },
        deleted_at: {
          type: Sequelize.DATE
        },
      },
      {
        engine: 'MYISAM', // default: 'InnoDB'
        charset: 'latin1' // default: null
      }
    )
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
