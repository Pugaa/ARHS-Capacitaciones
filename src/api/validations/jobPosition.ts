import { celebrate, Joi, Segments } from 'celebrate';

export default {
  createJobTitle: () =>
    celebrate({
      [Segments.BODY]: Joi.object().keys({
        title: Joi.string().required(),
        description: Joi.string(),
      }),
    }),
  associateJobCompetenciesToJobTitle: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        job_title_id: Joi.number(),
      }),
      [Segments.BODY]: Joi.object().keys({
        job_competence_ids: Joi.array().items(Joi.number()).required(),
      }),
    }),
  associateJobTitlesToJobCompetence: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        job_competence_id: Joi.number(),
      }),
      [Segments.BODY]: Joi.object().keys({
        job_title_ids: Joi.array().items(Joi.number()).required(),
      }),
    }),
  editJobTitle: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        job_title_id: Joi.number(),
      }),
      [Segments.BODY]: Joi.object().keys({
        title: Joi.string(),
        description: Joi.string(),
      }),
    }),
  deleteJobTitle: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        job_title_id: Joi.number(),
      }),
    }),
  getJobTitle: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        job_competence_id: Joi.number(),
      }),
    }),
  createJobCompetence: () =>
    celebrate({
      [Segments.BODY]: Joi.object().keys({
        title: Joi.string().required(),
        description: Joi.string(),
        type: Joi.string().required(),
      }),
    }),
  editJobCompetence: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        job_competence_id: Joi.number(),
      }),
      [Segments.BODY]: Joi.object().keys({
        title: Joi.string(),
        description: Joi.string(),
        type: Joi.string(),
      }),
    }),
  deleteJobCompetence: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        job_competence_id: Joi.number(),
      }),
    }),
  getJobCompetence: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        job_competence_id: Joi.number(),
      }),
    }),
};
