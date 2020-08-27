import { celebrate, Joi, Segments } from 'celebrate';

export default {
  mainRoute: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        area_id: Joi.number(),
      }),
    }),
  assignUserToGroup: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        area_id: Joi.string(),
        group_id: Joi.string(),
      }),
      [Segments.BODY]: Joi.object().keys({
        users_id: Joi.array().items(Joi.number().integer()).required(),
      }),
    }),
  createGroup: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        area_id: Joi.string(),
      }),
      [Segments.BODY]: Joi.object().keys({
        name: Joi.string().required(),
        description: Joi.string(),
        thumbnail: Joi.string(),
        is_active: Joi.boolean().required(),
      }),
    }),
  getGroups: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        area_id: Joi.string(),
      }),
    }),
  getGroupUsers: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        area_id: Joi.string(),
        group_id: Joi.string(),
      }),
      [Segments.QUERY]: Joi.object().keys({
        just_ids: Joi.boolean().allow(null),
        page: Joi.number().allow(null),
        limit: Joi.number().allow(null),
        order: Joi.string().pattern(new RegExp(/^(?:asc|desc)$/i)),
        order_by: Joi.string(),
      }),
    }),
  getGroupUsersUnattached: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        area_id: Joi.string(),
        group_id: Joi.string(),
      }),
      [Segments.QUERY]: Joi.object().keys({
        page: Joi.number().allow(null),
        limit: Joi.number().allow(null),
        order: Joi.string().pattern(new RegExp(/^(?:asc|desc)$/i)),
        order_by: Joi.string(),
      }),
    }),
  getGroup: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        area_id: Joi.string(),
        group_id: Joi.string(),
      }),
    }),
  updateGroup: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        area_id: Joi.string(),
        group_id: Joi.string(),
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
        area_id: Joi.string(),
        group_id: Joi.string(),
      }),
    }),
  searchUserFromGroup: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        area_id: Joi.string(),
        group_id: Joi.string(),
      }),
      [Segments.QUERY]: Joi.object().keys({
        q: Joi.string().required(),
        search_limit: Joi.number().integer().required(),
        search_by: Joi.string()
          .pattern(new RegExp(/^\w+(?:,\w+)*$/i))
          .required(),
      }),
    }),
  deleteUserFromGroup: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        group_id: Joi.string(),
        user_id: Joi.string(),
      }),
    }),
  deleteUsersFromGroup: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        area_id: Joi.string(),
        group_id: Joi.string(),
      }),
      [Segments.BODY]: Joi.object().keys({
        data: Joi.array().items(Joi.number().integer()).required(),
      }),
    }),
};
