import { Router, Request, Response, NextFunction } from 'express';
import { Container } from 'typedi';
import { Logger } from 'winston';
import UsersService from '../../services/users';
import middleware from '../middlewares';
import validate from '../validations/users';
import validateFromAuth from '../validations/auth';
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
   * CREATE USER
   */
  route.post(
    '/',
    validateFromAuth.signUp(),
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
   * POST MULTIPLE USERS (DEVELOPER ROUTE ¡NOT PRODUCTION!)
   */
  route.post('/dev/multi-users', passport.authenticate('jwt', { session: false }), async (req, res, next) => {
    const users = req.body.data;
    const usersServiceInstance = Container.get(UsersService);
    const data = await usersServiceInstance.createMultipleUsers(users);
    res.json(data);
  });
};
