import { Router, Request, Response, NextFunction } from 'express';
import { Container } from 'typedi';
import { Logger } from 'winston';
import { isCelebrate } from 'celebrate';
import validateReqOf from '../validations/auth';
import AuthService from '../../services/auth';
import { IUserInputDTO } from '../../interfaces/IUser';
import checkNewUser from '../middlewares/checkNewUser';
import passport from 'passport';
const route = Router();

export default (app: Router) => {
  app.use('/auth', route);

  /**
   *  SIGN UP
   */
  route.post(
    '/signup',
    validateReqOf.signUp(),
    checkNewUser,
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
  route.post('/signin', validateReqOf.signIn(), async (req: Request, res: Response, next: NextFunction) => {
    const logger: Logger = Container.get('logger');
    logger.debug('🔵 Calling /api/auth/signin endpoint, with body: %o', req.body);
    try {
      const authServiceInstance = Container.get(AuthService);
      const { token, expires } = await authServiceInstance.SignIn(
        req.body.username as string,
        req.body.password as string,
      );
      res.json({ token, expires });
    } catch (error) {
      logger.error(`🔴 Error: ${error}`);
      return next(error);
    }
  });

  route.get('/private', passport.authenticate('jwt', { session: false }), (req, res, next) => {
    res.json({ status: 'SUCCESS' });
  });

  /**
   * Celebrete error handler
   * ? Should I move this handler to the express loader file with the other error handlers ?
   */
  app.use((err: any, req: Request, res: Response, next: NextFunction) => {
    const logger: Logger = Container.get('logger');
    //If this is not a celebrate error pass forward to the next error handler
    if (!isCelebrate(err)) next(err);
    //Otherwise handle the celebrate error
    logger.error(`🔴 Error In the ${err.meta.source} segment, ${err.joi.message}`);
    res.status(400);
    res.json({
      status: 400,
      message: `In the ${err.meta.source} segment, ${err.joi.message}`,
      details: err.joi,
    });
  });
};
