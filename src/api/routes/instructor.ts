import { Router } from 'express';
import { Container } from 'typedi';
import { Logger } from 'winston';
import InstructorService from '../../services/instructor';
import validate from '../validations/instructor';
import passport from 'passport';

const route = Router();

export default (app: Router) => {
  app.use('/user-managment/instructors', route);

  /**
   * SEND INSTRUCTOR REQUEST
   */
  route.post(
    '/requests/send-request',
    validate.sendInstructorReq(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/user-managment/instructors/requests/send-request endpoint with POST Method');
      try {
        const instructorRequestDTO = req.body;

        const instructorServiceInstance = Container.get(InstructorService);

        const serviceResponse = await instructorServiceInstance.sendInstructorRequest(instructorRequestDTO);

        res.status(200).json(serviceResponse);
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * RESPONDE INSTRUCTOR REQUEST
   */
  route.post(
    '/requests/:instructor_request_id/responde-request',
    validate.respondeInstructorReq(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug(
        '🔵 Calling /api/user-managment/instructors/requests/:instructor_request_id/responde-request endpoint with POST Method',
      );
      try {
        const { instructor_request_id } = req.params;
        const { is_allowed, message } = req.body;

        const instructorServiceInstance = Container.get(InstructorService);

        const serviceResponse = await instructorServiceInstance.respondeInstructorRequest(
          parseInt(instructor_request_id),
          is_allowed as boolean,
          message as string,
        );

        res.status(200).json(serviceResponse);
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * GET INSTRUCTOR REQUESTS
   */
  route.get(
    '/requests',
    validate.getInstructorReqs(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/user-managment/instructors/requests endpoint with GET Method');
      try {
        const { order, order_by } = req.query;

        const instructorServiceInstance = Container.get(InstructorService);

        const serviceResponse = await instructorServiceInstance.getInstructorRequests({
          order: order as string,
          order_by: order_by as string,
        });

        res.status(200).json(serviceResponse);
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * GET INSTRUCTOR REQUEST
   */
  route.get(
    '/requests/:instructor_request_id',
    validate.getInstructorReqs(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/user-managment/instructors/requests/{id} endpoint with GET Method');
      try {
        const { instructor_request_id } = req.params;

        const instructorServiceInstance = Container.get(InstructorService);

        const serviceResponse = await instructorServiceInstance.getInstructorRequest(parseInt(instructor_request_id));

        /**
         * Check request as seen
         */
        await instructorServiceInstance.checkInstructorRequestAsSeen(parseInt(instructor_request_id));

        res.status(200).json(serviceResponse);
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * SEARCH INSTRUCTOR
   */
  route.get(
    '/search',
    validate.searchInstructor(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/user-managment/instructor/search endpoint with GET Method');
      try {
        const { q, search_limit, search_by } = req.query;
        const searchBy: Array<string> = (search_by as string).split(',');
        const instructorServiceInstance = Container.get(InstructorService);
        const instructor = await instructorServiceInstance.searchInstructor(
          q as string,
          parseInt(search_limit as string),
          searchBy,
        );
        res.status(200).json(instructor);
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * GET INSTRUCTORS
   */
  route.get('', passport.authenticate('jwt', { session: false }), async (req, res, next) => {
    const logger: Logger = Container.get('logger');
    logger.debug('🔵 Calling /api/user-managment/instructors endpoint with GET Method');
    try {
      const { page, limit, order, order_by } = req.query;
      const instructorServiceInstance = Container.get(InstructorService);
      const instructors = await instructorServiceInstance.getInstructors({
        page: parseInt(page as string),
        limit: parseInt(limit as string),
        order: order as string,
        order_by: order_by as string,
      });
      res.status(200).json(instructors);
    } catch (error) {
      logger.error(`🔴 Error: %o`, error);
      return next(error);
    }
  });
  /**
   * GET INSTRUCTOR
   */
  route.get(
    '/:instructor_id',
    validate.getInstructor(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/user-managment/instructor/{id} endpoint with GET Method');
      try {
        const { instructor_id } = req.params;

        const instructorServiceInstance = Container.get(InstructorService);
        const instructor = await instructorServiceInstance.getInstructor(parseInt(instructor_id));
        res.status(200).json(instructor);
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * CREATE INSTRUCTOR
   */
  route.post(
    '',
    validate.createInstructor(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/user-managment/instructor endpoint with POST Method');
      try {
        const instructorDTO = req.body;

        const instructorServiceInstance = Container.get(InstructorService);
        const instructor = await instructorServiceInstance.createInstructor(instructorDTO);
        res.status(200).json(instructor);
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * EDIT INSTRUCTOR
   */
  route.put(
    '/:instructor_id',
    validate.editInstructor(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/user-managment/instructors/{id} endpoint with PUT Method');
      try {
        const { instructor_id } = req.params;
        const instructorDTO = req.body;

        const instructorServiceInstance = Container.get(InstructorService);
        const instructor = await instructorServiceInstance.editInstructor(parseInt(instructor_id), instructorDTO);
        res.status(200).json(instructor);
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * DELETE INSTRUCTOR
   */
  route.delete(
    '/:instructor_id',
    validate.deleteInstructor(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/user-managment/instructors/{id} endpoint with DELETE Method');
      try {
        const { instructor_id } = req.params;

        const instructorServiceInstance = Container.get(InstructorService);
        const instructor = await instructorServiceInstance.deleteInstructor(parseInt(instructor_id));
        res.status(200).json(instructor);
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * CREATE SKILLS
   */
  route.post(
    '/:instructor_id/skills/create-requests',
    validate.createSkill(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/user-managment/instructors/{id}/skills endpoint with POST Method');
      try {
        const { instructor_id } = req.params;
        const { skills } = req.body;

        const instructorServiceInstance = Container.get(InstructorService);
        const skillResponse = await instructorServiceInstance.createSkills(parseInt(instructor_id), skills);
        res.status(200).json(skillResponse);
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * UPDATE SKILL
   */
  route.put(
    '/:instructor_id/skills/:skill_id',
    validate.updateSkill(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/user-managment/instructors/skills/{id} endpoint with PUT Method');
      try {
        const { skill_id } = req.params;
        const skillDTO = req.body;

        const instructorServiceInstance = Container.get(InstructorService);
        const updateSkillResponse = await instructorServiceInstance.editSkill(parseInt(skill_id), skillDTO);
        res.status(200).json(updateSkillResponse);
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * DELETE SKILL
   */
  route.delete(
    '/:instructor_id/skills/:skill_id',
    validate.deleteSkill(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/user-managment/instructors/skills/{id} endpoint with DELETE Method');
      try {
        const { skill_id } = req.params;

        const instructorServiceInstance = Container.get(InstructorService);
        const deleteSkillResponse = await instructorServiceInstance.deleteSkill(parseInt(skill_id));
        res.status(200).json(deleteSkillResponse);
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * DELETE SKILLS
   */
  route.post(
    '/:instructor_id/skills/delete-requests',
    validate.deleteSkills(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/user-managment/instructors/skills/delete-requests endpoint with POST Method');
      try {
        const { skill_ids } = req.body;

        const instructorServiceInstance = Container.get(InstructorService);
        const deleteSkillsResponse = await instructorServiceInstance.deleteSkills(skill_ids);
        res.status(200).json(deleteSkillsResponse);
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
};
