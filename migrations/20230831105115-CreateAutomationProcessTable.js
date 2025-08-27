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
      'automation_processes',
      {
        id: {
          type: Sequelize.UUID,
          defaultValue: Sequelize.UUIDV4,
          primaryKey: true
        },
        automationProcessTypeId: {
          type: Sequelize.UUID,
          allowNull: true
        },
        process_order: {
          type: Sequelize.INTEGER,
          allowNull: true
        },
        automationId: {
          type: Sequelize.UUID,
          allowNull: true
        },
        action: {
          type: Sequelize.TEXT,
          allowNull: true
        },
        delay: {
          type: Sequelize.INTEGER,
          allowNull: true
        },
        delayType: {
          type: Sequelize.INTEGER,
          allowNull: true,
        },
        notes: {
          type: Sequelize.STRING,
          allowNull: true
        },
        emailTemplateId: {
          type: Sequelize.INTEGER,
          allowNull: true
        },
        email_type: {
          type: Sequelize.INTEGER,
          allowNull: true
        },
        stopAutomation: {
          type: Sequelize.INTEGER,
          defaultValue: 0,
          allowNull: false
        },
        reminder_goals: {
          type: Sequelize.TEXT,
          allowNull: true
        },
        reminder_description: {
          type: Sequelize.TEXT,
          allowNull: true
        },
        task_goals: {
          type: Sequelize.TEXT,
          allowNull: true
        },
        task_description: {
          type: Sequelize.TEXT,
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
