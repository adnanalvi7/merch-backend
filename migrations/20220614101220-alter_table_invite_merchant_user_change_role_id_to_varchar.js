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
        queryInterface.changeColumn('merchant_invite_users', 'roleId', {
          type: Sequelize.STRING,
        }, {
          transaction: t
        }),

        queryInterface.changeColumn('merchant_users', 'role_id', {
          type: Sequelize.STRING,
        }, {
          transaction: t
        }),

        queryInterface.changeColumn('merchant_user_relations', 'role_id', {
          type: Sequelize.STRING,
        },{
          transaction:t
        })
      ])
    })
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
