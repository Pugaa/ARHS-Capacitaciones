import { celebrate, Joi, Segments } from 'celebrate';

export default {
  getUsers: () =>
    celebrate({
      [Segments.QUERY]: {
        folder_id: Joi.number().integer().required(),
        page: Joi.number().integer(),
        limit: Joi.number().integer(),
      },
    }),
  getFolder: () =>
    celebrate({
      [Segments.QUERY]: {
        folder_id: Joi.number().integer(),
      },
    }),
  createFolder: () =>
    celebrate({
      [Segments.BODY]: {
        parent_id: Joi.number().integer().required(),
        name: Joi.string().required(),
      },
    }),
  updateFolder: () =>
    celebrate({
      [Segments.BODY]: Joi.object().keys({
        id: Joi.number().integer().required(),
        data: {
          parent_id: Joi.number().integer(),
          name: Joi.string(),
        },
      }),
    }),
  deleteFolder: () =>
    celebrate({
      [Segments.BODY]: Joi.object().keys({
        id: Joi.number().integer().required(),
      }),
    }),
};
