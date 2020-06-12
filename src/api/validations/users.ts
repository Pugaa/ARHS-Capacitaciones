import { celebrate, Joi, Segments } from 'celebrate';

export default {
  getUsers: () =>
    celebrate({
      [Segments.QUERY]: {
        folder_id: Joi.number().integer(),
        page: Joi.number().integer(),
        limit: Joi.number().integer(),
        order: Joi.string().pattern(new RegExp(/^(?:asc|desc)$/i)),
        order_by: Joi.string(),
      },
    }),
};
