'use strict';

module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */
    return queryInterface.bulkInsert('`automation_process_types', [
      {
        name: 'Trigger',
        created_at: new Date(),
      },
      {
        name: 'Delay',
        created_at: new Date(),
      },
      {
        name: 'Email',
        created_at: new Date(),
      },
      {
        name: 'Task',
        created_at: new Date(),
      },
      {
        name: 'Reminder',
        created_at: new Date(),
      },
    ]);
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
