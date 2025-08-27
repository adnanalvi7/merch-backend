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
        queryInterface.changeColumn('merchant_users', 'id', {
          allowNull: false,
          type: Sequelize.UUID
        }, { transaction: t }),
        
        queryInterface.changeColumn('merchant_users_permissions', 'user_id', {
          type: Sequelize.UUID
        }, { transaction: t }),
      ])
    });
  },
   
  /**/
  async down(queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
  }
};
