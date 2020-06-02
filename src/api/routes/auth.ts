import { Router, Request, Response, NextFunction } from 'express';
import { Container } from 'typedi';
import { Logger } from 'winston';
import { celebrate, Joi, Segments, isCelebrate } from 'celebrate';
const route = Router();

export default (app: Router) => {
  app.use('/auth', route);

  route.post(
    '/signup',
    celebrate({
      [Segments.BODY]: Joi.object().keys({
        name: Joi.string().required(),
      }),
    }),
    async (req: Request, res: Response, next: NextFunction) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/auth/signup endpoint with body: %o', req.body);
      try {
        res.json({ status: 'OK', body: req.body });
      } catch (error) {
        logger.error(`🔴 Error: ${error}`);
        return next(error);
      }
    },
  );

  /**
   * Celebrete error handler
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
