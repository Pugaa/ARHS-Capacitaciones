import { celebrate, Joi, Segments } from 'celebrate';

export default {
  getFolders: () =>
    celebrate({
      [Segments.QUERY]: {
        as_a_tree: Joi.boolean(),
        as_ant_structure: Joi.boolean(),
        just_folders_without_children: Joi.boolean(),
      },
    }),
  getFolder: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        folder_id: Joi.string(),
      }),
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
      [Segments.PARAMS]: Joi.object().keys({
        folder_id: Joi.string(),
      }),
      [Segments.BODY]: Joi.object().keys({
        name: Joi.string(),
      }),
    }),
  deleteFolder: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        folder_id: Joi.string(),
      }),
    }),
  getFolderUsers: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        folder_id: Joi.string(),
      }),
      [Segments.QUERY]: {
        page: Joi.number().integer(),
        limit: Joi.number().integer(),
        order: Joi.string().pattern(new RegExp(/^(?:asc|desc)$/i)),
        order_by: Joi.string(),
      },
    }),
  searchFolderUsers: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        folder_id: Joi.string(),
      }),
      [Segments.QUERY]: {
        query: Joi.string()
          .pattern(new RegExp(/[a-zA-Z0-9\sÁ-ú]/i))
          .required(),
        search_limit: Joi.number().integer().required(),
        search_by: Joi.string()
          .pattern(new RegExp(/^\w+(?:,\w+)*$/i))
          .required(),
      },
    }),
};
