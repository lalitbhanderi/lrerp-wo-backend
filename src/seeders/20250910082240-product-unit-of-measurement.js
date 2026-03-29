'use strict';

const { v4: uuidv4 } = require('uuid');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert('product_unit_of_measurement', [
      {
        id: uuidv4(),
        // user_id: 0,
        // company_id: 0,
        description: 'Box',
        decimal: 2,
        divisible: 0,
        show_HxWxL_frame: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: uuidv4(),
        // user_id: 0,
        // company_id: 0,
        description: 'Feet',
        decimal: 2,
        divisible: 0,
        show_HxWxL_frame: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: uuidv4(),
        // user_id: 0,
        // company_id: 0,
        description: 'Kgs',
        decimal: 2,
        divisible: 0,
        show_HxWxL_frame: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: uuidv4(),
        // user_id: 0,
        // company_id: 0,
        description: 'Marcs',
        decimal: 2,
        divisible: 0,
        show_HxWxL_frame: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: uuidv4(),
        // user_id: 0,
        // company_id: 0,
        description: 'Pcs',
        decimal: 2,
        divisible: 0,
        show_HxWxL_frame: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: uuidv4(),
        // user_id: 0,
        // company_id: 0,
        description: 'Unit',
        decimal: 2,
        divisible: 0,
        show_HxWxL_frame: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: uuidv4(),
        // user_id: 0,
        // company_id: 0,
        description: 'Others',
        decimal: 2,
        divisible: 0,
        show_HxWxL_frame: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('product_unit_of_measurement', null, {});
  },
};
