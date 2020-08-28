import { celebrate, Joi, Segments } from 'celebrate';

export default {
  createArea: () =>
    celebrate({
      [Segments.BODY]: Joi.object().keys({
        title: Joi.string().required(),
        description: Joi.string(),
        color: Joi.string(),
      }),
    }),
  getArea: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        area_id: Joi.string(),
      }),
    }),
  deleteArea: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        area_id: Joi.string(),
      }),
    }),
  updateArea: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        area_id: Joi.string(),
      }),
      [Segments.BODY]: Joi.object().keys({
        title: Joi.string(),
        description: Joi.string(),
        color: Joi.string(),
      }),
    }),
  searchArea: () =>
    celebrate({
      [Segments.QUERY]: Joi.object().keys({
        q: Joi.string().required(),
        search_limit: Joi.number().integer().required(),
        search_by: Joi.string()
          .pattern(new RegExp(/^\w+(?:,\w+)*$/i))
          .required(),
      }),
    }),
};
