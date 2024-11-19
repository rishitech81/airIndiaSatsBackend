"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    /**
     * Add seed commands here.
     *
     * Example:
     *  queryInterface.bulkInsert('People', [{
     *   name: 'John Doe',
     *   isBetaMember: false
     * }], {});
     */
    await Promise.all([
      queryInterface.bulkDelete("edb_users", null, { truncate: true }),
      queryInterface.bulkDelete("edb_mail_templates", null, { truncate: true }),
      queryInterface.bulkDelete("edb_custom_pages", null, { truncate: true }),
      queryInterface.bulkDelete("edb_contact_us", null, { truncate: true }),
      queryInterface.bulkDelete("edb_roles", null, { truncate: true }),
    ])
      .then((results) => {
        console.log("Truncated table successfully");
      })
      .catch((err) => {
        console.log(err);
      });
  },

  async down(queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     *  queryInterface.bulkDelete('People', null, {});
     */
    //  queryInterface.bulkInsert(
    //   "edb_countries",
    //   [
    //     {
    //       country_name: "Andorra",
    //       country_code: "AD",
    //       status: "active",
    //       created_at: "2022-09-23 10:39:16",
    //       updated_at: null,
    //     },
    //   ],
    //   {},
    // );
  },
};
