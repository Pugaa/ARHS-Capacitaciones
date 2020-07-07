import { Router, Request, Response, NextFunction } from 'express';
import { Container } from 'typedi';
import { Logger } from 'winston';
import UsersService from '../../services/user';
import middleware from '../middlewares';
import validate from '../validations/user';
import passport from 'passport';
import { IUserInputDTO } from '../../interfaces/IUser';
const route = Router();

export default (app: Router) => {
  app.use('/user-managment/users', route);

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
        const { search_by, search_limit, q } = req.query;

        const searchBy: Array<string> = (search_by as string).split(',');

        const usersServiceInstance = Container.get(UsersService);

        const searchResults = await usersServiceInstance.searchUser(
          q as string,
          searchBy,
          parseInt(search_limit as string),
        );
        res.json({ data: searchResults });
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * GET USERS
   */
  route.get('', validate.getUsers(), passport.authenticate('jwt', { session: false }), async (req, res, next) => {
    const logger: Logger = Container.get('logger');
    logger.debug('🔵 Calling /api/user-managment/users endpoint with GET Method');
    try {
      const { page, limit, order, order_by } = req.query;

      const usersServiceInstance = Container.get(UsersService);

      const usersRecord = await usersServiceInstance.getUsers({
        page: parseInt(page as string),
        limit: parseInt(limit as string),
        order: order as string,
        order_by: order_by as string,
      });
      res.json({ data: usersRecord });
    } catch (error) {
      logger.error(`🔴 Error: %o`, error);
      return next(error);
    }
  });
  /**
   * GET USER
   */
  route.get(
    '/:user_id',
    validate.getUser(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/users/user endpoint with GET Method');
      try {
        const { user_id } = req.params;
        const usersServiceInstance = Container.get(UsersService);
        const userData = await usersServiceInstance.getUser(parseInt(user_id as string));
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
    '',
    validate.createUser(),
    passport.authenticate('jwt', { session: false }),
    middleware.checkNewUserIsUnique,
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/user-managment/users endpoint with POST Method');
      try {
        const usersServiceInstance = Container.get(UsersService);
        const userDTO: IUserInputDTO = req.body;
        const data = await usersServiceInstance.createUser(userDTO);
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
    '/:user_id',
    validate.updateUser(),
    passport.authenticate('jwt', { session: false }),
    async (req: Request, res: Response, next: NextFunction) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/users/ endpoint with PUT Method');
      try {
        const userDTO = req.body;
        const { user_id } = req.params;
        const usersServiceInstance = Container.get(UsersService);
        const data = await usersServiceInstance.updateUser(parseInt(user_id), userDTO);
        res.status(201).json({ data });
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
    '/:user_id',
    validate.deleteUser(),
    passport.authenticate('jwt', { session: false }),
    async (req: Request, res: Response, next: NextFunction) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/user-managment/users/:id endpoint with DELETE Method');
      try {
        const { user_id } = req.params;
        const usersServiceInstance = Container.get(UsersService);
        const deleteUserRes = await usersServiceInstance.deleteUser(parseInt(user_id as string));
        res.status(200).json(deleteUserRes);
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
