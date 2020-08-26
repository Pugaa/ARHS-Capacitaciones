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
};
