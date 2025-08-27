'use strict';

module.exports = {
  async up (queryInterface, Sequelize) {
     /**
     * Add altering commands here.
     */
      queryInterface.createTable(
        'custom_values',
        {
          id: {
            type: Sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true
          },
          createdAt: {
            type: Sequelize.DATE
          },
          updatedAt: {
            type: Sequelize.DATE
          },
          deletedAt: {
            type: Sequelize.DATE
          },
          name: Sequelize.STRING,
          //foreign key usage
          merchant_id: {
              type: Sequelize.INTEGER,
              references: {
                  model: 'merchants',
                  key: 'id'
              },
              onUpdate: 'cascade',
              onDelete: 'cascade'
          },
          //foreign key usage
          module_name: Sequelize.STRING,
          dropdown_name: Sequelize.STRING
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
     */
    return queryInterface.dropTable('custom_values');

  }
};
