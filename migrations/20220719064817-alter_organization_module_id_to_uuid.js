'use strict';

module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */

    return queryInterface.sequelize.transaction(t => {
      return Promise.all([
        queryInterface.changeColumn('merchant_organizations', 'id', {
          type: Sequelize.UUID
        }, { transaction: t }),

        queryInterface.changeColumn('merchant_organization_emails', 'id', {
          type: Sequelize.UUID
        }, { transaction: t }),

        queryInterface.changeColumn('merchant_organization_emails', 'organization_id', {
          type: Sequelize.UUID
        }, { transaction: t }),

        queryInterface.changeColumn('merchant_organization_main_addresses', 'id', {
          type: Sequelize.UUID
        }, { transaction: t }),

        queryInterface.changeColumn('merchant_organization_main_addresses', 'organization_id', {
          type: Sequelize.UUID
        }, { transaction: t }),

        queryInterface.changeColumn('merchant_organization_relations', 'id', {
          type: Sequelize.UUID
        }, { transaction: t }),

        queryInterface.changeColumn('merchant_organization_relations', 'organization_id', {
          type: Sequelize.UUID
        }, { transaction: t }),

        queryInterface.changeColumn('merchant_organization_social_links', 'id', {
          type: Sequelize.UUID
        }, { transaction: t }),

        queryInterface.changeColumn('merchant_organization_social_links', 'organization_id', {
          type: Sequelize.UUID
        }, { transaction: t }),

        queryInterface.changeColumn('merchant_organization_contacts', 'id', {
          type: Sequelize.UUID
        }, { transaction: t }),

        queryInterface.changeColumn('merchant_organization_contacts', 'organization_id', {
          type: Sequelize.UUID
        }, { transaction: t }),

        queryInterface.changeColumn('merchant_organization_tags', 'id', {
          type: Sequelize.UUID
        }, { transaction: t }),

        queryInterface.changeColumn('merchant_organization_tags', 'organization_id', {
          type: Sequelize.UUID
        }, { transaction: t }),

      ])
    });
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
  }
};
