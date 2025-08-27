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
        queryInterface.addColumn('tasks', 'occurrence', {
          type: Sequelize.DataTypes.INTEGER,
          allowNull: true
        }, { transaction: t }),
        queryInterface.addColumn('tasks', 'duration', {
          type: Sequelize.INTEGER,
          allowNull: true
        }, { transaction: t }),
        queryInterface.addColumn('tasks', 'reminder_time', {
          type: Sequelize.STRING,
          allowNull: true
        }, { transaction: t })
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
