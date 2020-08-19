import { celebrate, Joi, Segments } from 'celebrate';

export default {
  createUser: () =>
    celebrate({
      [Segments.BODY]: Joi.object().keys({
        role_id: Joi.number().integer().required(),
        first_name: Joi.string().required(),
        last_name: Joi.string().required(),
        email: Joi.string()
          .pattern(new RegExp(/^([a-zA-Z0-9_\-.]+)@([a-zA-Z0-9_\-.]+)\.([a-zA-Z]{2,5})$/))
          .required(),
        username: Joi.string().alphanum().required(),
        password: Joi.string().required(),
        is_active: Joi.boolean().required(),
        department: Joi.string().allow(null),
        phone: Joi.number().integer().allow(null),
        job_title_id: Joi.number().required(),
        city: Joi.string().allow(null),
        region: Joi.string().allow(null),
        hiring_date: Joi.date().allow(null),
        employee_code: Joi.string().alphanum().allow(null),
        photo: Joi.string().allow(null),
        folder_id: Joi.number().integer().allow(null),
      }),
    }),
  updateUser: () =>
    celebrate({
      [Segments.PARAMS]: {
        user_id: Joi.number(),
      },
      [Segments.BODY]: Joi.object().keys({
        role_id: Joi.number().integer(),
        first_name: Joi.string(),
        last_name: Joi.string(),
        email: Joi.string().pattern(new RegExp(/^([a-zA-Z0-9_\-.]+)@([a-zA-Z0-9_\-.]+)\.([a-zA-Z]{2,5})$/)),
        username: Joi.string().alphanum(),
        password: Joi.string(),
        is_active: Joi.boolean(),
        department: Joi.string().allow(null),
        phone: Joi.number().integer().allow(null),
        job_title_id: Joi.number().allow(null),
        city: Joi.string().allow(null),
        region: Joi.string().allow(null),
        hiring_date: Joi.date().allow(null),
        employee_code: Joi.string().alphanum().allow(null),
        photo: Joi.string().allow(null),
        folder_id: Joi.number().integer().allow(null),
      }),
    }),
  getUsers: () =>
    celebrate({
      [Segments.QUERY]: {
        page: Joi.number().integer(),
        limit: Joi.number().integer(),
        order: Joi.string().pattern(new RegExp(/^(?:asc|desc)$/i)),
        order_by: Joi.string(),
      },
    }),
  searchUser: () =>
    celebrate({
      [Segments.QUERY]: {
        q: Joi.string()
          .pattern(new RegExp(/[a-zA-Z0-9\sÁ-ú]/i))
          .required(),
        search_limit: Joi.number().integer().required(),
        search_by: Joi.string()
          .pattern(new RegExp(/^\w+(?:,\w+)*$/i))
          .required(),
      },
    }),
  getUser: () =>
    celebrate({
      [Segments.PARAMS]: {
        user_id: Joi.number(),
      },
    }),
  deleteUser: () =>
    celebrate({
      [Segments.PARAMS]: {
        user_id: Joi.number(),
      },
    }),
};
