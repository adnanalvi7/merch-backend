'use strict';

module.exports = {
  async up (queryInterface, Sequelize) {
    return queryInterface.createTable('merchant_user_main_addresses', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      merchant_user_id: {
        allowNull: true,
        type: Sequelize.INTEGER,
        references: { model: 'merchant_users', key: 'id' }
      },
      merchant_invite_user_id: {
        allowNull: true,
        type: Sequelize.INTEGER,
      },
      title: {
        type: Sequelize.TEXT,
      },
      country_id: {
        type: Sequelize.INTEGER,
        references: { model: 'countries', key: 'id' }

      },
      state_id: {
        type: Sequelize.INTEGER,
        references: { model: 'states', key: 'id' }
      },
      city_name: {
        type: Sequelize.STRING,
        allowNull: true
      },
      postal_code: {
        type: Sequelize.STRING,
      },
      street_name: {
        type: Sequelize.STRING,
      },
      house_number: {
        type: Sequelize.STRING,
      },
      interior_number: {
        type: Sequelize.STRING,
      },
      default_address: {
        type: Sequelize.INTEGER,
        default: 0
      },
      additional_add_show: {
        type: Sequelize.INTEGER,
        default: 0
      },
      status: {
        type: Sequelize.INTEGER,
        default: 1
      },
      created_by: {
        type: Sequelize.INTEGER,
      },
      created_at: {
        type: Sequelize.DATE,
      },
      updated_at: {
        type: Sequelize.DATE
      },
      deleted_at : {
        type: Sequelize.DATE
      }
    });
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('merchant_user_main_addresses');
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
  }
};
