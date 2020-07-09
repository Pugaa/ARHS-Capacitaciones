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
   * GET INSTRUCTORS
   */
  route.get('', passport.authenticate('jwt', { session: false }), async (req, res, next) => {
    const logger: Logger = Container.get('logger');
    logger.debug('🔵 Calling /api/user-managment/instructors endpoint with GET Method');
    try {
      const instructorServiceInstance = Container.get(InstructorService);
      const instructors = await instructorServiceInstance.getInstructors();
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
   * CREATE SKILL
   */
  route.post(
    '/:instructor_id/skills',
    validate.createSkill(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/user-managment/instructor endpoint with POST Method');
      try {
        const { instructor_id } = req.params;
        const { title } = req.body;

        const instructorServiceInstance = Container.get(InstructorService);
        const instructor = await instructorServiceInstance.createSkill(parseInt(instructor_id), title);
        res.status(200).json(instructor);
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
};
