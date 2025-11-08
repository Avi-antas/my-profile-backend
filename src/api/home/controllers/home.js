'use strict';

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::home.home', ({ strapi }) => ({
  async find(ctx) {
    try {
      // Fetch the single "Home" entry and populate the navigation relation
      const entity = await strapi.db.query('api::home.home').findOne({
        where: {},
        populate: {
          navigations: { populate: true }, // 👈 change this to your actual relation name
        },
      });

      return { data: entity };
    } catch (error) {
      console.error('Error fetching home:', error);
      ctx.throw(500, 'Failed to fetch home data');
    }
  },
}));
