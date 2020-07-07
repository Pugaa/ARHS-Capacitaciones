import { Router, Request, Response, NextFunction } from 'express';
import { Container } from 'typedi';
import { Logger } from 'winston';
import { isCelebrate } from 'celebrate';
import validateReqOf from '../validations/auth';
import AuthService from '../../services/auth';
import { IUserInputDTO } from '../../interfaces/IUser';
import middleware from '../middlewares';
import passport from 'passport';
const route = Router();

export default (app: Router) => {
  app.use('/user-managment/auth', route);

  /**
   *  SIGN UP
   */
  route.post(
    '/sign-up',
    validateReqOf.signUp(),
    middleware.checkNewUserIsUnique,
    async (req: Request, res: Response, next: NextFunction) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/auth/signup endpoint with body: %o', req.body);
      try {
        const authServiceInstance = Container.get(AuthService);
        const data = await authServiceInstance.SignUp(req.body as IUserInputDTO);
        res.json({ data });
      } catch (error) {
        logger.error(`🔴 Error: ${error}`);
        return next(error);
      }
    },
  );
  /**
   * SIGN IN
   */
  route.post('/sign-in', validateReqOf.signIn(), async (req: Request, res: Response, next: NextFunction) => {
    const logger: Logger = Container.get('logger');
    logger.debug('🔵 Calling /api/auth/signin endpoint, with body: %o', req.body);
    try {
      const authServiceInstance = Container.get(AuthService);
      const { token, expires, current_user } = await authServiceInstance.SignIn(
        req.body.username as string,
        req.body.password as string,
      );
      res.json({ token, expires, current_user });
    } catch (error) {
      logger.error(`🔴 Error: ${error}`);
      return next(error);
    }
  });

  route.get('/check-access', passport.authenticate('jwt', { session: false }), (req, res, next) => {
    res.status(200).json({ message: 'ACCESS ALLOWED' });
  });
};
