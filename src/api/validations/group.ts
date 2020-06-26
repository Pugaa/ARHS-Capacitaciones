import { celebrate, Joi, Segments } from 'celebrate';

export default {
  assignUserToGroup: () =>
    celebrate({
      [Segments.BODY]: Joi.object().keys({
        group_id: Joi.number().integer().required(),
        users_id: Joi.array().items(Joi.number().integer()).required(),
      }),
    }),
  createGroup: () =>
    celebrate({
      [Segments.BODY]: Joi.object().keys({
        name: Joi.string(),
        description: Joi.string(),
        thumbnail: Joi.string(),
        is_active: Joi.boolean(),
      }),
    }),
};
