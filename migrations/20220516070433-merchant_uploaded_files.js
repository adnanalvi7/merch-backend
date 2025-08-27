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
      'merchant_upload_files',
      {
        id: {
          type: Sequelize.UUID,
          defaultValue: Sequelize.UUIDV4,
          primaryKey: true
        },
        name: {
          type: Sequelize.STRING,
          allowNull: true
        },
        status: {
          type: Sequelize.STRING,
          allowNull: true
        },
        file_link: {
          type: Sequelize.STRING,
          allowNull: true
        },
        selected_column: {
          type: Sequelize.TEXT,
          allowNull: true
        },
        confirm: {
          type: Sequelize.TEXT,
          allowNull: true
        },
        tag: {
          type: Sequelize.STRING,
          trim: true,
          allowNull:true
        },
        duplicate_email: {
          type: Sequelize.STRING,
          trim: true,
          allowNull:true
        },
        action: {
          type: Sequelize.STRING,
          trim: true,
          allowNull:true
        },
        //foreign key usage
        merchantId: {
          type: Sequelize.INTEGER,
          references: {
            model: 'merchants',
            key: 'id'
          },
          onUpdate: 'cascade',
          onDelete: 'cascade'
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
    return queryInterface.dropTable('merchant_upload_files');
  }
};
