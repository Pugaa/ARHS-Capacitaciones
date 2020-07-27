import { celebrate, Joi, Segments } from 'celebrate';

export default {
  createCourse: () =>
    celebrate({
      [Segments.BODY]: Joi.object().keys({
        course: {
          title: Joi.string().required(),
          description: Joi.string(),
          thumbnail: Joi.string(),
          type: Joi.string().required(),
          instructor_id: Joi.number().integer().required(),
          reward_points: Joi.number().integer().required(),
        },
        learning_goals: Joi.array().items(Joi.string()).required(),
        required_skills: Joi.array().items(Joi.string()).required(),
        categories: Joi.array().items(Joi.number().integer()).required(),
      }),
    }),
  getCourses: () =>
    celebrate({
      [Segments.BODY]: Joi.object().keys({}),
    }),
  getCourse: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        course_id: Joi.string(),
      }),
    }),
};
