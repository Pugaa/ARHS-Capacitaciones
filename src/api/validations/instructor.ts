import { celebrate, Joi, Segments } from 'celebrate';

export default {
  getInstructors: () => celebrate({}),
  getInstructor: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        instructor_id: Joi.string(),
      }),
    }),
  createInstructor: () =>
    celebrate({
      [Segments.BODY]: Joi.object().keys({
        user_id: Joi.number().integer().required(),
        description: Joi.string().required(),
        // skills: Joi.array().items(Joi.string()).required(),
      }),
    }),
  editInstructor: () =>
    celebrate({
      [Segments.BODY]: Joi.object().keys({
        user_id: Joi.number().integer(),
        description: Joi.string(),
      }),
      [Segments.PARAMS]: Joi.object().keys({
        instructor_id: Joi.string(),
      }),
    }),
  deleteInstructor: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        instructor_id: Joi.string(),
      }),
    }),
  createSkill: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        instructor_id: Joi.string(),
      }),
      [Segments.BODY]: Joi.object().keys({
        title: Joi.string().required(),
      }),
    }),
};
