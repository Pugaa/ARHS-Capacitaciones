import { Router } from 'express';
import { Container } from 'typedi';
import { Logger } from 'winston';
import AreaService from '../../services/area';
import validate from '../validations/area';
import passport from 'passport';
const route = Router();

export default (app: Router) => {
  app.use('/user-managment/areas', route);
  /**
   * CREATE AREA
   */
  route.post('', validate.createArea(), passport.authenticate('jwt', { session: false }), async (req, res, next) => {
    const logger: Logger = Container.get('logger');
    logger.debug('🔵 Calling /api/user-managment/areas endpoint with POST Method');
    try {
      const areaServiceInstance = Container.get(AreaService);

      const areaDTO = req.body;

      const areaRecord = await areaServiceInstance.createArea(areaDTO);

      res.status(200).json({ message: 'area created', data: areaRecord });
    } catch (error) {
      logger.error(`🔴 Error: %o`, error);
      return next(error);
    }
  });
  /**
   * GET AREAS
   */
  route.get('', passport.authenticate('jwt', { session: false }), async (req, res, next) => {
    const logger: Logger = Container.get('logger');
    logger.debug('🔵 Calling /api/user-managment/areas endpoint with GET Method');
    try {
      const areaServiceInstance = Container.get(AreaService);

      const areaRecord = await areaServiceInstance.getAreas();

      res.status(200).json({ message: 'areas obtained', data: areaRecord });
    } catch (error) {
      logger.error(`🔴 Error: %o`, error);
      return next(error);
    }
  });
};
