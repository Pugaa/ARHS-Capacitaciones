import { Router, Request, Response, NextFunction } from 'express';
import { Container } from 'typedi';
import { Logger } from 'winston';
import UsersService from '../../services/users';
import middleware from '../middlewares';
import validate from '../validations/users';
import passport from 'passport';
import { IUserInputDTO } from '../../interfaces/IUser';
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
      const { folder_id, page, limit, order, order_by } = req.query;

      const usersServiceInstance = Container.get(UsersService);

      if (page && !limit)
        throw {
          status: 400,
          message: 'You must especify the limit too',
        };
      if (limit && !page)
        throw {
          status: 400,
          message: 'You must especify the page too',
        };

      const data = await usersServiceInstance.getUsers({
        paginated: page && limit ? true : false,
        folder: parseInt(folder_id as string),
        page: parseInt(page as string),
        limit: parseInt(limit as string),
        order: order as string,
        orderBy: order_by as string,
      });
      res.json(data);
    } catch (error) {
      logger.error(`🔴 Error: %o`, error);
      return next(error);
    }
  });
  /**
   * GET USER
   */
  route.get(
    '/user/:id',
    validate.getUser(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/users/user endpoint with GET Method');
      try {
        const { id } = req.params;
        const usersServiceInstance = Container.get(UsersService);
        const userData = await usersServiceInstance.getUser(parseInt(id as string));
        res.status(200).json({ data: userData });
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * CREATE USER
   */
  route.post(
    '/',
    validate.createUser(),
    passport.authenticate('jwt', { session: false }),
    middleware.checkNewUserIsUnique,
    async (req: Request, res: Response, next: NextFunction) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/users/ endpoint with POST Method');
      try {
        const usersServiceInstance = Container.get(UsersService);
        const data = await usersServiceInstance.createUser(req.body as IUserInputDTO);
        res.json({ data });
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * SEARCH USER
   */
  route.get(
    '/search',
    validate.searchUser(),
    passport.authenticate('jwt', { session: false }),
    async (req: Request, res: Response, next: NextFunction) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/users/search endpoint with GET Method');
      try {
        const search_by = req.query.search_by as string;
        const query = req.query.q as string;
        const searchLimit = parseInt(req.query.search_limit as string);
        const folderId = parseInt(req.query.folder_id as string);

        const searchBy: Array<string> = search_by.split(',');

        const usersServiceInstance = Container.get(UsersService);
        const data = await usersServiceInstance.searchUser(query, searchBy, searchLimit, folderId);
        res.json({ data });
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * UPDATE USER
   */
  route.put(
    '/',
    validate.updateUser(),
    passport.authenticate('jwt', { session: false }),
    async (req: Request, res: Response, next: NextFunction) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/users/ endpoint with PUT Method');
      try {
        const { id, data: userData } = req.body;
        const usersServiceInstance = Container.get(UsersService);
        const data = await usersServiceInstance.updateUser(id, userData);
        res.status(201).json({ message: data });
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * DELETE USER
   */
  route.delete(
    '/:id',
    validate.deleteUser(),
    passport.authenticate('jwt', { session: false }),
    async (req: Request, res: Response, next: NextFunction) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/users/:id endpoint with DELETE Method');
      try {
        const { id } = req.params;
        const usersServiceInstance = Container.get(UsersService);
        const deleteUserRes = await usersServiceInstance.deleteUser(parseInt(id as string));
        res.status(200).json({ message: deleteUserRes });
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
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
