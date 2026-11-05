'use strict'

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.changeColumn('messages', 'id', Sequelize.STRING, {
        transaction,
      })
      await queryInterface.sequelize.query(
        'DROP SEQUENCE IF EXISTS "messages_id_seq";',
        { transaction },
      )
    })
  },
}
