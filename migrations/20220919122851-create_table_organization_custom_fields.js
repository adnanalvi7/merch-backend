'use strict';

module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */

    queryInterface.createTable(
      'organization_custom_fields',
      {
        id: {
          type: Sequelize.UUID,
          defaultValue: Sequelize.UUIDV4,
          primaryKey: true
        },
        merchant_id: {
          type: Sequelize.UUID,
          allowNull: true
        },
        field_type_id: {
          type: Sequelize.UUID,
          allowNull: true
        },
        name: {
          type: Sequelize.STRING,
          allowNull: true
        },
        order: {
          type: Sequelize.INTEGER,
          allowNull: true
        },
        status: {
          type: Sequelize.INTEGER,
          allowNull: true,
          defaultValue:1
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
    return queryInterface.dropTable('organization_custom_fields');
  }
};
