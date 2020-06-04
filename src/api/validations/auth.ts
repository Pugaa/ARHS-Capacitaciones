import { celebrate, Joi, Segments } from 'celebrate';

export default {
  signUp: () =>
    celebrate({
      [Segments.BODY]: Joi.object().keys({
        role_id: Joi.number().integer(),
        first_name: Joi.string(),
        last_name: Joi.string(),
        email: Joi.string().pattern(new RegExp(/^([a-zA-Z0-9_\-.]+)@([a-zA-Z0-9_\-.]+)\.([a-zA-Z]{2,5})$/)),
        username: Joi.string().alphanum(),
        password: Joi.string(),
        is_active: Joi.boolean(),
        department: Joi.string(),
        job_title: Joi.string(),
        city: Joi.string(),
        region: Joi.string(),
        hiring_date: Joi.date(),
        employee_code: Joi.string().alphanum(),
        photo: Joi.string(),
        path: Joi.string(),
      }),
    }),
  signIn: () =>
    celebrate({
      [Segments.BODY]: Joi.object().keys({
        email: Joi.string().pattern(new RegExp(/^([a-zA-Z0-9_\-.]+)@([a-zA-Z0-9_\-.]+)\.([a-zA-Z]{2,5})$/)),
        username: Joi.string().alphanum(),
        password: Joi.string(),
      }),
    }),
};
