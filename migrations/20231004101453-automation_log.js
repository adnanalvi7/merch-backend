'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */
    queryInterface.createTable(
      'automations_logs',
      {
        id: {
          type: Sequelize.UUID,
          defaultValue: Sequelize.UUIDV4,
          primaryKey: true
        },
        user_id: {
          type: Sequelize.UUID,
          allowNull: true
        },
        merchant_id: {
          type: Sequelize.UUID,
          allowNull: true
        },
        automation_id: {
          type: Sequelize.UUID,
          allowNull: true
        },
        automation_type: {
          type: Sequelize.UUID,
          allowNull: true
        },
        automation_process_type: {
          type: Sequelize.UUID,
          allowNull: true
        },
        email_type: {
          type: Sequelize.UUID,
          allowNull: true
        },
        email_template_id: {
          type: Sequelize.UUID,
          allowNull: true
        },
        process_order: {
          type: Sequelize.INTEGER,
          allowNull: true
        },
        automation_run_time: {
          type: Sequelize.DATE,
          allowNull: true
        },
        status: {
          type: Sequelize.INTEGER,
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

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
  }
};


