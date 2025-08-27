'use strict';

const { v4: uuidv4 } = require('uuid');

module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */
    const lead_triggers = [
      {
        "name": "Leads",
        "triggers": [
          {
            id: uuidv4(),
            name: 'If deal {enters, exit, rotten} the {stage}',            
            trigger_name: 'If deal {a[0]} the {a[1]}',
            data: JSON.stringify([{"ID":"trigger_name","Label":"Trigger Name","Type":"select","Value":"enters,exit,rotten"},{"ID":"stage","Label":"Stage","Type":"select","Value":""}]),
            created_at: new Date(),
            updated_at: new Date(),
          },
          {
            id: uuidv4(),
            name: 'If deal is {days} and {stage/or empty}',            
            trigger_name: 'If deal is {a[0]} and {a[1]}',
            data: JSON.stringify([{"ID":"day","Label":"Day","Type":"text","Value":""},{"ID":"stage","Label":"Stage","Type":"select","Value":""}]),
            created_at: new Date(),
            updated_at: new Date(),
          },
          {
            id: uuidv4(),
            name: 'If deal is marked as {won, lost, abandoned}',
            trigger_name: 'If deal is marked as {a[0]}',
            data: JSON.stringify([{"ID":"deal_state","Label":"deal State","Type":"select","Value":"won,lost,abandoned"}]),
            created_at: new Date(),
            updated_at: new Date(),
          },
          {
            id: uuidv4(),
            name: 'If deal {$ value} is {<=, =, >=} and stage is {stage/or empty}',
            trigger_name: 'If deal {a[0]} is {a[1]} and stage is {a[2]}',
            data: JSON.stringify([{"ID":"value","Label":"Value","Type":"text","Value":""},{"ID":"symbol","Label":"Symbol","Type":"select","Value":"<=,=,>="},{"ID":"stage","Label":"Stage","Type":"select","Value":""}]),
            created_at: new Date(),
            updated_at: new Date(),
          },
          {
            id: uuidv4(),
            name: 'If deal forecast is {<=, =, >=} than {days} and stage is {NOT or IS } {stage}',
            trigger_name: 'If deal forecast is {a[0]} than {a[1]} and stage is {a[2]}',
            data: JSON.stringify([{"ID":"symbol","Label":"Symbol","Type":"select","Value":"<=,=,>="},{"ID":"day","Label":"Day","Type":"text","Value":""},{"ID":"stage","Label":"Stage","Type":"select","Value":""}]),
            created_at: new Date(),
            updated_at: new Date(),
          },
          {
            id: uuidv4(),
            name: 'If deal stage is {stage} and {days on stage} is {<=, =, >=}',
            trigger_name: 'If deal stage is {a[0]} and {a[1]} is {a[2]}',
            data: JSON.stringify([{"ID":"stage","Label":"Stage","Type":"select","Value":""},{"ID":"day","Label":"Day","Type":"text","Value":""},{"ID":"symbol","Label":"Symbol","Type":"select","Value":"<=,=,>="}]),
            created_at: new Date(),
            updated_at: new Date(),
          },
          {
            id: uuidv4(),
            name: 'If lead tag is = {tag}',
            trigger_name: 'If lead tag is = {a[0]}',
            data: JSON.stringify([{"ID":"tag","Label":"Tag","Type":"select","Value":""}]),
            created_at: new Date(),
            updated_at: new Date(),
          },
        ]
      },
    ];
    
    const contact_triggers = [
      {
        "name": "Contacts",
        "triggers": [
          {
            id: uuidv4(),
            name: 'If contact is assigned to {member}',            
            trigger_name: 'If contact is assigned to {a[0]}',
            data: JSON.stringify([{"ID":"member","Label":"Member","Type":"select","Value":""}]),
            created_at: new Date(),
            updated_at: new Date(),
          },
          {
            id: uuidv4(),
            name: 'If new contact is created',            
            trigger_name: 'New contact is created',
            data: JSON.stringify([]),
            created_at: new Date(),
            updated_at: new Date(),
          },
          {
            id: uuidv4(),
            name: 'If contact tag is = {tag}',            
            trigger_name: 'If contact tag is = {a[0]}',
            data: JSON.stringify([{"ID":"tag","Label":"Tag","Type":"select","Value":""}]),
            created_at: new Date(),
            updated_at: new Date(),
          },
        ]
      },
    ];

    {
      lead_triggers.forEach(async (res) => {

        let Id = uuidv4();
        await queryInterface.sequelize.query(
          "INSERT INTO  automation_triggers (id, name, created_at, updated_at) VALUES (:id, :name, :created_at, :updated_at)",
          {
            replacements: { id: Id, name: res.name, created_at: new Date(), updated_at: new Date() },
            type: queryInterface.sequelize.QueryTypes.INSERT,
          }
        )

        {
          const updatedReasonArr = res.triggers.map((obj) => {
            return { ...obj, automation_trigger_id: Id };
          });

          await queryInterface.bulkInsert('triggers', updatedReasonArr)
        }
      })
    }


    {
      contact_triggers.forEach(async (res) => {

        let Id = uuidv4();
        await queryInterface.sequelize.query(
          "INSERT INTO  automation_triggers (id, name, created_at, updated_at) VALUES (:id, :name, :created_at, :updated_at)",
          {
            replacements: { id: Id, name: res.name, created_at: new Date(), updated_at: new Date() },
            type: queryInterface.sequelize.QueryTypes.INSERT,
          }
        )

        {
          const updatedReasonArr = res.triggers.map((obj) => {
            return { ...obj, automation_trigger_id: Id };
          });

          await queryInterface.bulkInsert('triggers', updatedReasonArr)
        }
      })
    }
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
    return queryInterface.dropTable('automation_triggers');
  }
};
