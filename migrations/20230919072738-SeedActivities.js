'use strict';

module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */
    return queryInterface.bulkInsert('activities', [{
      id: 1,
      name: 'Contact created',
      activityMain_id: 1,
      created_at: new Date(),
      updated_at: new Date()
    }, {
      id: 2,
      name: 'Lead create',
      activityMain_id: 2,
      created_at: new Date(),
      updated_at: new Date()
    }, {
      id: 3,
      name: 'Deal (based on deal types) stage changed to: (Select lead stage)',
      activityMain_id: 2,
      created_at: new Date(),
      updated_at: new Date()
    }, {
      id: 4,
      name: 'Lead disqualified, lost, won',
      activityMain_id: 2,
      created_at: new Date(),
      updated_at: new Date()
    }, {
      id: 5,
      name: 'Quote sent',
      activityMain_id: 3,
      created_at: new Date(),
      updated_at: new Date()
    }, {
      id: 6,
      name: 'Quote accepted by client',
      activityMain_id: 3,
      created_at: new Date(),
      updated_at: new Date()
    }, {
      id: 7,
      name: 'Quote to sales order',
      activityMain_id: 3,
      created_at: new Date(),
      updated_at: new Date()
    }, {
      id: 8,
      name: 'Invoice created',
      activityMain_id: 4,
      created_at: new Date(),
      updated_at: new Date()
    }, {
      id: 9,
      name: 'Quote date',
      activityMain_id: 3,
      created_at: new Date(),
      updated_at: new Date()
    }, {
      id: 10,
      name: 'New sales order created',
      activityMain_id: 4,
      created_at: new Date(),
      updated_at: new Date()
    }, {
      id: 11,
      name: 'Payment date past due',
      activityMain_id: 5,
      created_at: new Date(),
      updated_at: new Date()
    }, {
      id: 12,
      name: 'Payment  reminder due in X days',
      activityMain_id: 5,
      created_at: new Date(),
      updated_at: new Date()
    }
    ]);
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
    return queryInterface.dropTable('activities');
  }
};
