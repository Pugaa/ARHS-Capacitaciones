import { celebrate, Joi, Segments } from 'celebrate';

export default {
  createJobTitle: () =>
    celebrate({
      [Segments.BODY]: Joi.object().keys({
        title: Joi.string().required(),
        description: Joi.string().allow(null, ''),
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
  unassociateJobCompetenceToJobTitle: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        job_title_id: Joi.number(),
      }),
      [Segments.BODY]: Joi.object().keys({
        job_competence_id: Joi.number().integer().required(),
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
        title: Joi.string().allow(null, ''),
        description: Joi.string().allow(null, ''),
      }),
    }),
  deleteJobTitle: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        job_title_id: Joi.number(),
      }),
    }),
  searchJobTitle: () =>
    celebrate({
      [Segments.QUERY]: Joi.object().keys({
        q: Joi.string().required(),
        search_limit: Joi.number().integer().required(),
        search_by: Joi.string()
          .pattern(new RegExp(/^\w+(?:,\w+)*$/i))
          .required(),
      }),
    }),
  getJobTitle: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        job_title_id: Joi.number(),
      }),
    }),
  createJobCompetence: () =>
    celebrate({
      [Segments.BODY]: Joi.object().keys({
        title: Joi.string().required(),
        description: Joi.string().allow(null, ''),
        type: Joi.string().required(),
      }),
    }),
  editJobCompetence: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        job_competence_id: Joi.number(),
      }),
      [Segments.BODY]: Joi.object().keys({
        title: Joi.string().allow(null, ''),
        description: Joi.string().allow(null, ''),
        type: Joi.string().allow(null, ''),
      }),
    }),
  deleteJobCompetence: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        job_competence_id: Joi.number(),
      }),
    }),
  getJobCompetencies: () =>
    celebrate({
      [Segments.QUERY]: Joi.object().keys({
        filter_by: Joi.string().pattern(new RegExp(/^(?:soft|technical|cardinal)$/i)),
      }),
    }),
  getJobCompetence: () =>
    celebrate({
      [Segments.PARAMS]: Joi.object().keys({
        job_competence_id: Joi.number(),
      }),
    }),
};
