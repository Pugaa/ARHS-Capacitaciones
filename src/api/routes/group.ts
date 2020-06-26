import { Router } from 'express';
import { Container } from 'typedi';
import { Logger } from 'winston';
import GroupService from '../../services/group';
import validate from '../validations/group';
import passport from 'passport';
const route = Router();

export default (app: Router) => {
  app.use('/groups', route);
  /**
   * GET GROUPS
   */
  route.get('/', passport.authenticate('jwt', { session: false }), async (req, res, next) => {
    const logger: Logger = Container.get('logger');
    logger.debug('🔵 Calling /api/groups/ endpoint with GET Method');
    try {
      const groupServiceInstance = Container.get(GroupService);
      const users = await groupServiceInstance.getGroups();

      res.status(200).json(users);
    } catch (error) {
      logger.error(`🔴 Error: %o`, error);
      return next(error);
    }
  });
};
