'use strict';

module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */

    await queryInterface.addColumn(
      'items',
      'first_url_title',
      {
        type: Sequelize.STRING,
        allowNull: true
      }
    )
    return queryInterface.addColumn(
      'items',
      'second_url_title',
      {
        type: Sequelize.STRING,
        allowNull: true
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

    await queryInterface.removeColumn(
      'items',
      'first_url_title'
    )
    await queryInterface.removeColumn(
      'items',
      'second_url_title'
    )
  }
};
