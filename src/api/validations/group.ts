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
        name: Joi.string().required(),
        description: Joi.string(),
        thumbnail: Joi.string(),
        is_active: Joi.boolean().required(),
      }),
    }),
  getGroupUsers: () =>
    celebrate({
      [Segments.QUERY]: Joi.object().keys({
        group_id: Joi.number().integer().required(),
        just_ids: Joi.boolean().allow(null),
        page: Joi.number().allow(null),
        limit: Joi.number().allow(null),
        order: Joi.string().pattern(new RegExp(/^(?:asc|desc)$/i)),
        order_by: Joi.string(),
      }),
    }),
  getGroup: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        id: Joi.string(),
      }),
    }),
  updateGroup: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        id: Joi.string(),
      }),
      [Segments.BODY]: Joi.object().keys({
        name: Joi.string(),
        description: Joi.string(),
        thumbnail: Joi.string(),
        is_active: Joi.boolean(),
      }),
    }),
  deleteGroup: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        id: Joi.string(),
      }),
    }),
  searchUserFromGroup: () =>
    celebrate({
      [Segments.QUERY]: Joi.object().keys({
        group_id: Joi.string().required(),
        q: Joi.string().required(),
        search_limit: Joi.number().integer().required(),
        search_by: Joi.string()
          .pattern(new RegExp(/^\w+(?:,\w+)*$/i))
          .required(),
      }),
    }),
  deleteUsersFromGroup: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        id: Joi.string().required(),
      }),
      [Segments.BODY]: Joi.object().keys({
        users_id: Joi.array().items(Joi.number().integer()).required(),
      }),
    }),
};
