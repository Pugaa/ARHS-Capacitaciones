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
};
