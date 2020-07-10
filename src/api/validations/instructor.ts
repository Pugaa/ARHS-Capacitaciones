import { celebrate, Joi, Segments } from 'celebrate';

export default {
  getInstructors: () =>
    celebrate({
      [Segments.BODY]: Joi.object().keys({
        page: Joi.number().integer(),
        limit: Joi.number().integer(),
        order: Joi.string().pattern(new RegExp(/^(?:asc|desc)$/i)),
        order_by: Joi.string(),
      }),
    }),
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
        description: Joi.string(),
      }),
    }),
  editInstructor: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        instructor_id: Joi.string(),
      }),
      [Segments.BODY]: Joi.object().keys({
        user_id: Joi.number().integer(),
        description: Joi.string(),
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
        skills: Joi.array().items(Joi.string()).required(),
      }),
    }),
  updateSkill: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        instructor_id: Joi.string(),
        skill_id: Joi.string(),
      }),
      [Segments.BODY]: Joi.object().keys({
        instructor_id: Joi.string(),
        title: Joi.string(),
      }),
    }),
  deleteSkill: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        instructor_id: Joi.string(),
        skill_id: Joi.string(),
      }),
    }),
  deleteSkills: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        instructor_id: Joi.string(),
      }),
      [Segments.BODY]: Joi.object().keys({
        skill_ids: Joi.array().items(Joi.number()).required(),
      }),
    }),
};
