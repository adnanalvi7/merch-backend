const fs = require('fs')
const data = require('../app/frontend/v1/modulesRights/merchantRights.json')
module.exports = {
  
  async up (queryInterface, Sequelize) {
    return queryInterface.bulkUpdate('merchant_app_modules', {
      rights: data,
    }, {
      slug: 'merchant',
    },
  )
    
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     */
     return queryInterface.bulkUpdate('merchant_app_modules', {
      rights: '',
    }, {
      slug: 'merchant',
    },
  )
    
  }
};
