import { Router } from 'express';
import { Container } from 'typedi';
import { Logger } from 'winston';
import UsersService from '../../services/users';
import validate from '../validations/users';
import passport from 'passport';
const route = Router();

export default (app: Router) => {
  app.use('/users', route);

  /**
   * GET USERS
   */
  route.get('/', validate.getUsers(), passport.authenticate('jwt', { session: false }), async (req, res, next) => {
    const logger: Logger = Container.get('logger');
    logger.debug('🔵 Calling /api/users/ endpoint with GET Method');
    try {
      const { folder_id, page, limit } = req.query;

      const usersServiceInstance = Container.get(UsersService);
      const data = await usersServiceInstance.getUsers({
        paginated: page && limit ? true : false,
        folder: parseInt(folder_id as string),
        page: parseInt(page as string),
        limit: parseInt(limit as string),
      });
      res.json(data);
    } catch (error) {
      logger.error(`🔴 Error: ${error}`);
      return next(error);
    }
  });
  /**
   * GET FOLDERS & GET FOLDER
   */
  route.get(
    '/folders',
    validate.getFolder(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/users/folders endpoint with GET Method');
      try {
        const { folder_id } = req.query;
        if (folder_id) {
          const usersServiceInstance = Container.get(UsersService);
          const folder = await usersServiceInstance.getFolder(parseInt(folder_id as string));
          res.json(folder);
        } else {
          const usersServiceInstance = Container.get(UsersService);
          const folders = await usersServiceInstance.getFolders();
          res.json(folders);
        }
      } catch (error) {
        logger.error(`🔴 Error: ${error}`);
        return next(error);
      }
    },
  );
  /**
   * CREATE NEW FOLDER
   */
  route.post(
    '/folders',
    validate.createFolder(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/users/folders endpoint with POST Method');
      try {
        const { parent_id, name } = req.body;
        const usersServiceInstance = Container.get(UsersService);
        const folder = await usersServiceInstance.createFolder(parent_id, name);
        res.json(folder);
      } catch (error) {
        logger.error(`🔴 Error: ${error}`);
        return next(error);
      }
    },
  );
  /**
   * UPDATE FOLDER
   */
  route.put(
    '/folders',
    validate.updateFolder(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/users/folders endpoint with PUT Method');
      try {
        const { id, data } = req.body;
        const usersServiceInstance = Container.get(UsersService);
        const folder = await usersServiceInstance.updateFolder(id, data);
        res.json(folder);
      } catch (error) {
        logger.error(`🔴 Error: ${error}`);
        return next(error);
      }
    },
  );
  /**
   * DELETE FOLDER
   */
  route.delete(
    '/folders',
    validate.deleteFolder(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/users/folders endpoint with DELETE Method');
      try {
        const { id } = req.body;
        const usersServiceInstance = Container.get(UsersService);
        const folder = await usersServiceInstance.deleteFolder(id as number);
        res.json(folder);
      } catch (error) {
        logger.error(`🔴 Error: ${error}`);
        return next(error);
      }
    },
  );
  /**
   * POST MULTIPLE USERS (DEVELOPER ROUTE ¡NOT PRODUCTION!)
   */
  route.post('/dev/multi-users', passport.authenticate('jwt', { session: false }), async (req, res, next) => {
    const users = req.body.data;
    const usersServiceInstance = Container.get(UsersService);
    const data = await usersServiceInstance.createMultipleUsers(users);
    res.json(data);
  });
};
