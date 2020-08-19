import { celebrate, Joi, Segments } from 'celebrate';

export default {
  signUp: () =>
    celebrate({
      [Segments.BODY]: Joi.object().keys({
        role_id: Joi.number().integer(),
        first_name: Joi.string().required(),
        last_name: Joi.string().required(),
        email: Joi.string()
          .pattern(new RegExp(/^([a-zA-Z0-9_\-.]+)@([a-zA-Z0-9_\-.]+)\.([a-zA-Z]{2,5})$/))
          .required(),
        username: Joi.string().alphanum().required(),
        password: Joi.string().required(),
        is_active: Joi.boolean().required(),
        department: Joi.string(),
        phone: Joi.string().allow(null),
        job_title_id: Joi.number().allow(null),
        city: Joi.string(),
        region: Joi.string(),
        hiring_date: Joi.date(),
        employee_code: Joi.string().alphanum(),
        photo: Joi.string(),
        folder_id: Joi.number().integer(),
      }),
    }),
  signIn: () =>
    celebrate({
      [Segments.BODY]: Joi.object().keys({
        username: Joi.string().pattern(new RegExp(/^[a-zA-Z]\w+(@\w+\.\w{1,5})?$/i)),
        password: Joi.string().required(),
      }),
    }),
};
