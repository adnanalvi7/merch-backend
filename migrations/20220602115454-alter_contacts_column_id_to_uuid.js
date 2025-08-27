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
        queryInterface.changeColumn('merchant_customers', 'id', {
          type: Sequelize.UUID,
          defaultValue: Sequelize.UUIDV4
        }, { transaction: t }),

        queryInterface.changeColumn('merchant_customers_relations', 'customer_id', {
          type: Sequelize.UUID,
        }, { transaction: t }),

        queryInterface.changeColumn('merchant_customer_billing_addresses', 'customer_id', {
          type: Sequelize.UUID,
        }, { transaction: t }),

        queryInterface.changeColumn('merchant_customer_contacts', 'customer_id', {
          type: Sequelize.UUID,
        }, { transaction: t }),

        queryInterface.changeColumn('merchant_customer_emails', 'customer_id', {
          type: Sequelize.UUID,
        }, { transaction: t }),

        queryInterface.changeColumn('merchant_customer_leads', 'customer_id', {
          type: Sequelize.UUID,
        }, { transaction: t }),

        queryInterface.changeColumn('merchant_customer_mailing_addresses', 'customer_id', {
          type: Sequelize.UUID,
        }, { transaction: t }),

        queryInterface.changeColumn('merchant_customer_main_addresses', 'customer_id', {
          type: Sequelize.UUID,
        }, { transaction: t }),

        queryInterface.changeColumn('merchant_customer_quotes', 'customer_id', {
          type: Sequelize.UUID,
        }, { transaction: t }),

        queryInterface.changeColumn('merchant_customer_social_infos', 'customer_id', {
          type: Sequelize.UUID,
        }, { transaction: t }),

        queryInterface.changeColumn('merchant_customer_social_links', 'customer_id', {
          type: Sequelize.UUID,
        }, { transaction: t }),
      ])
    });
  },

  async down(queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */

    /*return Promise.all([
      queryInterface.changeColumn('merchant_customers', 'id', {
        type: Sequelize.INTEGER,
        autoIncrement: true,
      })
    ])*/
  }
};
