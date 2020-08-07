import { celebrate, Joi, Segments } from 'celebrate';

export default {
  createCourse: () =>
    celebrate({
      [Segments.BODY]: Joi.object().keys({
        course: {
          title: Joi.string().required(),
          description: Joi.string(),
          thumbnail: Joi.string(),
          cost: Joi.number(),
          type: Joi.string().required(),
          instructor_id: Joi.number().integer().required(),
          reward_points: Joi.number().integer().required(),
        },
        learning_goals: Joi.array().items({ goal: Joi.string() }).required(),
        required_skills: Joi.array().items({ requirement: Joi.string() }).required(),
        categories: Joi.array().items({ id: Joi.number().integer() }).required(),
      }),
    }),
  getCourses: () =>
    celebrate({
      [Segments.QUERY]: {
        page: Joi.number().integer(),
        limit: Joi.number().integer(),
        order: Joi.string().pattern(new RegExp(/^(?:asc|desc)$/i)),
        order_by: Joi.string(),
        filter: Joi.string()
          .pattern(new RegExp(/^(?:category|instructor|date-range|status)$/i))
          .allow('', null),
        category_id: Joi.string().allow('', null),
        instructor_id: Joi.string().allow('', null),
        published: Joi.number().allow('', null),
        date_in: Joi.string().allow('', null),
        date_out: Joi.string().allow('', null),
      },
    }),
  getCoursesArchived: () =>
    celebrate({
      [Segments.QUERY]: {
        page: Joi.number().integer(),
        limit: Joi.number().integer(),
        order: Joi.string().pattern(new RegExp(/^(?:asc|desc)$/i)),
        order_by: Joi.string(),
      },
    }),
  restoreArchivedCourse: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        course_id: Joi.string(),
      }),
    }),
  getCourse: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        course_id: Joi.string(),
      }),
    }),
  deleteCourse: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        course_id: Joi.string(),
      }),
    }),
  updateCourse: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        course_id: Joi.string(),
      }),
      [Segments.BODY]: Joi.object().keys({
        title: Joi.string(),
        description: Joi.string(),
        thumbnail: Joi.string(),
        cost: Joi.number(),
        type: Joi.string(),
        instructor_id: Joi.number().integer(),
        reward_points: Joi.number().integer(),
      }),
    }),
  createCourseLearningGoal: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        course_id: Joi.string(),
      }),
      [Segments.BODY]: Joi.object().keys({
        goal: Joi.string().required(),
      }),
    }),
  getCourseLearningGoals: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        course_id: Joi.string(),
      }),
    }),
  createCourseRequiredSkill: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        course_id: Joi.string(),
      }),
      [Segments.BODY]: Joi.object().keys({
        requirement: Joi.string().required(),
      }),
    }),
  getCourseRequiredSkills: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        course_id: Joi.string(),
      }),
    }),
  assignCourseCategory: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        course_id: Joi.string(),
      }),
      [Segments.BODY]: Joi.object().keys({
        category_id: Joi.number().required(),
      }),
    }),
  unassignCourseCategory: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        course_id: Joi.number(),
        category_id: Joi.number(),
      }),
    }),
  deleteCourseLearningGoal: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        course_id: Joi.string(),
        learning_goal_id: Joi.string(),
      }),
    }),
  deleteCourseRequiredSkill: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        course_id: Joi.string(),
        required_skill_id: Joi.string(),
      }),
    }),
  searchCourse: () =>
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
  createCategory: () =>
    celebrate({
      [Segments.BODY]: Joi.object().keys({
        category: Joi.string().required(),
      }),
    }),
  updateCategory: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        category_id: Joi.string(),
      }),
      [Segments.BODY]: Joi.object().keys({
        category: Joi.string(),
      }),
    }),
  deleteCategory: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        category_id: Joi.string(),
      }),
    }),
  getCategory: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        category_id: Joi.string(),
      }),
    }),
  // getCategories: () => celebrate({}),
};
