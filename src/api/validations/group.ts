import { celebrate, Joi, Segments } from 'celebrate';

export default {
  signIn: () =>
    celebrate({
      [Segments.BODY]: Joi.object().keys({
        password: Joi.string().required(),
      }),
    }),
};
