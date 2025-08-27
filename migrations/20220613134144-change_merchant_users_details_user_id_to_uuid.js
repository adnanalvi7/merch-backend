'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     * 
     * 
     */
    try{
      await queryInterface.removeConstraint(
        'merchant_user_details',
        'user_idx'
      );
  
      return queryInterface.sequelize.transaction(t => {
        return Promise.all([
          queryInterface.changeColumn('merchant_users', 'id', {
            allowNull: false,
            type: Sequelize.UUID
          }, { transaction: t }),
  
          queryInterface.changeColumn('merchant_user_details', 'user_id', {
            type: Sequelize.UUID,
            defaultValue: Sequelize.UUIDV4
          }, { transaction: t }),
        ])
      });
    }catch(Exception){

    }
    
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
