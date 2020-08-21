import { Router } from 'express';
import { Container } from 'typedi';
import { Logger } from 'winston';
import JobPositionService from '../../services/jobPosition';
import validate from '../validations/jobPosition';
import passport from 'passport';
import { parse } from 'path';
const route = Router();

export default (app: Router) => {
  app.use('/user-managment/job-positions', route);
  /**
   * CREATE JOB TITLES
   */
  route.post(
    '/job-titles',
    validate.createJobTitle(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/user-managment/jon-positions/job-titles endpoint with POST Method');
      try {
        const jobPositionServiceInstance = Container.get(JobPositionService);

        const jobTitleDTO = req.body;

        const jobTitleRecords = await jobPositionServiceInstance.createJobTitle(jobTitleDTO);

        res.status(200).json({ message: 'job title created', data: jobTitleRecords });
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * ASSOCIATE JOB COMPETENCES TO JOB TITLE
   */
  route.post(
    '/job-titles/:job_title_id/associate-competencies',
    validate.associateJobCompetenciesToJobTitle(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/user-managment/jon-positions/job-titles endpoint with POST Method');
      try {
        const jobPositionServiceInstance = Container.get(JobPositionService);

        const { job_title_id } = req.params;
        const { job_competence_ids } = req.body;

        await jobPositionServiceInstance.associateCompetenciesToJobTitle(parseInt(job_title_id), job_competence_ids);

        res.status(200).json({ message: 'job competencies associated' });
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * UNASSOCIATE JOB COMPETENCE TO JOB TITLE
   */
  route.post(
    '/job-titles/:job_title_id/unassociate-competence',
    validate.unassociateJobCompetenceToJobTitle(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug(
        '🔵 Calling /api/user-managment/jon-positions/job-titles/{id}/unassociate-competence endpoint with POST Method',
      );
      try {
        const jobPositionServiceInstance = Container.get(JobPositionService);

        const { job_title_id } = req.params;
        const { job_competence_id } = req.body;

        await jobPositionServiceInstance.unassociateCompetenceToJobTitle(
          parseInt(job_title_id),
          parseInt(job_competence_id),
        );

        res.status(200).json({ message: 'job competencies unassociated' });
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * ASSOCIATE JOB TITLES TO JOB COMPETENCE
   */
  route.post(
    '/job-competencies/:job_competence_id/associate-titles',
    validate.associateJobTitlesToJobCompetence(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug(
        '🔵 Calling /api/user-managment/jon-positions/job-competencies/associate-titles endpoint with POST Method',
      );
      try {
        const jobPositionServiceInstance = Container.get(JobPositionService);

        const { job_competence_id } = req.params;
        const { job_title_ids } = req.body;

        await jobPositionServiceInstance.associateTitlesToJobCompetence(parseInt(job_competence_id), job_title_ids);

        res.status(200).json({ message: 'job titles associated' });
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * GET JOB TITLES
   */
  route.get('/job-titles', passport.authenticate('jwt', { session: false }), async (req, res, next) => {
    const logger: Logger = Container.get('logger');
    logger.debug('🔵 Calling /api/user-managment/jon-positions/job-titles endpoint with GET Method');
    try {
      const jobPositionServiceInstance = Container.get(JobPositionService);

      const jobTitleRecords = await jobPositionServiceInstance.getJobTitles();

      res.status(200).json({ message: 'job titles gotten', data: jobTitleRecords });
    } catch (error) {
      logger.error(`🔴 Error: %o`, error);
      return next(error);
    }
  });
  /**
   * SEARCH JOB TITLE
   */
  route.get(
    '/job-titles/search',
    validate.searchJobTitle(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/user-managment/jon-positions/job-titles/search endpoint with GET Method');
      try {
        const jobPositionServiceInstance = Container.get(JobPositionService);

        const { q, search_limit, search_by } = req.query;
        const searchBy: Array<string> = (search_by as string).split(',');

        const jobTitleRecords = await jobPositionServiceInstance.searchJobTitles({
          q: q as string,
          search_limit: parseInt(search_limit as string),
          search_by: searchBy,
        });

        res.status(200).json({ message: 'job title searched', data: jobTitleRecords });
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * GET JOB TITLE
   */
  route.get(
    '/job-titles/:job_title_id',
    validate.getJobTitle(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/user-managment/jon-positions/job-titles/{id} endpoint with GET Method');
      try {
        const jobPositionServiceInstance = Container.get(JobPositionService);

        const { job_title_id } = req.params;

        const jobTitleRecords = await jobPositionServiceInstance.getJobTitle(parseInt(job_title_id));

        res.status(200).json({ message: 'job title gotten', data: jobTitleRecords });
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * UPDATE JOB TITLE
   */
  route.put(
    '/job-titles/:job_title_id',
    validate.editJobTitle(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/user-managment/jon-positions/job-titles/{id} endpoint with PUT Method');
      try {
        const jobPositionServiceInstance = Container.get(JobPositionService);

        const { job_title_id } = req.params;
        const jobTitleDTO = req.body;

        await jobPositionServiceInstance.updateJobTitle(parseInt(job_title_id), jobTitleDTO);

        res.status(200).json({ message: 'job title updated' });
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * DELETE JOB TITLE
   */
  route.delete(
    '/job-titles/:job_title_id',
    validate.deleteJobTitle(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/user-managment/jon-positions/job-titles/{id} endpoint with DELETE Method');
      try {
        const jobPositionServiceInstance = Container.get(JobPositionService);

        const { job_title_id } = req.params;

        await jobPositionServiceInstance.deleteJobTitle(parseInt(job_title_id));

        res.status(200).json({ message: 'job title deleted' });
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );

  /**
   * CREATE JOB COMPETENCE
   */
  route.post(
    '/job-competencies',
    validate.createJobCompetence(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/user-managment/jon-positions/job-competencies endpoint with POST Method');
      try {
        const jobPositionServiceInstance = Container.get(JobPositionService);

        const jobCompetenceDTO = req.body;

        const jobCompetenceRecords = await jobPositionServiceInstance.createJobCompetence(jobCompetenceDTO);

        res.status(200).json({ message: 'job competence created', data: jobCompetenceRecords });
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * GET JOB COMPETENCIES
   */
  route.get(
    '/job-competencies',
    validate.getJobCompetencies(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/user-managment/jon-positions/job-competencies endpoint with GET Method');
      try {
        const jobPositionServiceInstance = Container.get(JobPositionService);

        const { filter_by } = req.query;

        const jobCompetenceRecords = await jobPositionServiceInstance.getJobCompetences({
          filter_by: filter_by as string,
        });

        res.status(200).json({ message: 'OK', data: jobCompetenceRecords });
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * SEARCH JOB COMPETENCE
   */
  route.get(
    '/job-competencies/search',
    validate.searchJobTitle(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/user-managment/jon-positions/job-competencies/search endpoint with GET Method');
      try {
        const jobPositionServiceInstance = Container.get(JobPositionService);

        const { q, search_limit, search_by } = req.query;
        const searchBy: Array<string> = (search_by as string).split(',');

        const jobCompetenciesRecords = await jobPositionServiceInstance.searchJobCompetences({
          q: q as string,
          search_limit: parseInt(search_limit as string),
          search_by: searchBy,
        });

        res.status(200).json({ message: 'job competence searched', data: jobCompetenciesRecords });
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * GET JOB COMPETENCE
   */
  route.get(
    '/job-competencies/:job_competence_id',
    validate.getJobCompetence(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/user-managment/jon-positions/job-competencies/{id} endpoint with GET Method');
      try {
        const jobPositionServiceInstance = Container.get(JobPositionService);

        const { job_competence_id } = req.params;

        const jobCompetenceRecords = await jobPositionServiceInstance.getJobCompetence(parseInt(job_competence_id));

        res.status(200).json({ message: 'job competence gotten', data: jobCompetenceRecords });
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * UPDATE JOB COMPETENCE
   */
  route.put(
    '/job-competencies/:job_competence_id',
    validate.editJobCompetence(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/user-managment/jon-positions/job-competencies/{id} endpoint with PUT Method');
      try {
        const jobPositionServiceInstance = Container.get(JobPositionService);

        const { job_competence_id } = req.params;
        const jobCompetenceDTO = req.body;

        await jobPositionServiceInstance.updateJobCompetence(parseInt(job_competence_id), jobCompetenceDTO);

        res.status(200).json({ message: 'job competence updated' });
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * DELETE JOB COMPETENCE
   */
  route.delete(
    '/job-competencies/:job_competence_id',
    validate.deleteJobCompetence(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/user-managment/jon-positions/job-competencies/{id} endpoint with DELETE Method');
      try {
        const jobPositionServiceInstance = Container.get(JobPositionService);

        const { job_competence_id } = req.params;

        await jobPositionServiceInstance.deleteJobCompetence(parseInt(job_competence_id));

        res.status(200).json({ message: 'job competence deleted' });
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
};
