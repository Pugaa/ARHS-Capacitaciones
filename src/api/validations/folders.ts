import { celebrate, Joi, Segments } from 'celebrate';

export default {
  getFolder: () =>
    celebrate({
      [Segments.QUERY]: {
        folder_id: Joi.number().integer(),
        as_a_tree: Joi.boolean(),
        as_ant_structure: Joi.boolean(),
        just_folders_without_children: Joi.boolean(),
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
