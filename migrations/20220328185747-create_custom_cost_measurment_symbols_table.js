'use strict';

module.exports = {
  async up (queryInterface, Sequelize) {
     /**
     * Add altering commands here.
     */
      queryInterface.createTable(
        'custom_cost_measurment_symbols',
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
          }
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
    return queryInterface.dropTable('custom_cost_measurment_symbols');

  }
};
