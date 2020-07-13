import { celebrate, Joi, Segments } from 'celebrate';

export default {
  getInstructors: () =>
    celebrate({
      [Segments.QUERY]: Joi.object().keys({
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
        is_intern: Joi.boolean().required(),
        description: Joi.string(),
        certificate: Joi.string(),
      }),
    }),
  editInstructor: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        instructor_id: Joi.string(),
      }),
      [Segments.BODY]: Joi.object().keys({
        user_id: Joi.number().integer(),
        is_intern: Joi.boolean(),
        description: Joi.string(),
        certificate: Joi.string(),
      }),
    }),
  searchInstructor: () =>
    celebrate({
      [Segments.QUERY]: Joi.object().keys({
        q: Joi.string().required(),
        search_limit: Joi.number().integer().required(),
        search_by: Joi.string()
          .pattern(new RegExp(/^\w+(?:,\w+)*$/i))
          .required(),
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
  sendInstructorReq: () =>
    celebrate({
      [Segments.BODY]: Joi.object().keys({
        user_id: Joi.number().integer().required(),
        message: Joi.string(),
      }),
    }),
  getInstructorReqs: () =>
    celebrate({
      [Segments.QUERY]: Joi.object().keys({
        order: Joi.string().pattern(new RegExp(/^(?:asc|desc)$/i)),
        order_by: Joi.string(),
      }),
    }),
  getInstructorReq: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        instructor_request_id: Joi.number().integer(),
      }),
    }),
  respondeInstructorReq: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        instructor_request_id: Joi.number().integer(),
      }),
      [Segments.BODY]: Joi.object().keys({
        is_allowed: Joi.boolean().required(),
        message: Joi.string().required(),
      }),
    }),
};
