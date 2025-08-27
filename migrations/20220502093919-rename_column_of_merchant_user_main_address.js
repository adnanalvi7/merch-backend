'use strict';

module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */

    await queryInterface.removeConstraint(
      'merchant_user_main_addresses',
      'merchant_user_main_addresses_ibfk_2'
    );
  
    await queryInterface.removeConstraint(
      'merchant_user_main_addresses',
      'merchant_user_main_addresses_ibfk_3'
    );

    await queryInterface.changeColumn('merchant_user_main_addresses', 'country_id', {
      type:Sequelize.STRING,
      allowNull: true
    });

    await queryInterface.changeColumn('merchant_user_main_addresses', 'state_id', {
      type:Sequelize.STRING,
      allowNull: true
    });

    await queryInterface.renameColumn('merchant_user_main_addresses','country_id','country')
    return queryInterface.renameColumn('merchant_user_main_addresses','state_id','state')
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */

    queryInterface.changeColumn(
      'merchant_user_main_addresses',
      'country',
      {
        type: Sequelize.INTEGER,
        allowNull: true
      }
    )

    await queryInterface.renameColumn('merchant_user_main_addresses','country','country_id')
    return queryInterface.renameColumn('merchant_user_main_addresses','state','state_id')
  }
};
