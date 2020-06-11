import { celebrate, Joi, Segments } from 'celebrate';

export default {
  getUsers: () =>
    celebrate({
      [Segments.QUERY]: {
        folder_id: Joi.number().integer().required(),
        page: Joi.number().integer(),
        limit: Joi.number().integer(),
      },
    }),
};
