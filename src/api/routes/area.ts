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
   * SEARCH AREAS
   */
  route.get(
    '/search',
    validate.searchArea(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/user-managment/areas/search endpoint with GET Method');
      try {
        const areaServiceInstance = Container.get(AreaService);

        const { q, search_limit, search_by } = req.query;
        const searchBy: Array<string> = (search_by as string).split(',');

        const areaRecord = await areaServiceInstance.searchAreas({
          q: q as string,
          search_limit: parseInt(search_limit as string),
          search_by: searchBy,
        });

        res.status(200).json({ message: 'areas obtained', data: areaRecord });
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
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
  /**
   * GET AREA
   */
  route.get(
    '/:area_id',
    validate.getArea(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/user-managment/areas endpoint with GET Method');
      try {
        const areaServiceInstance = Container.get(AreaService);

        const { area_id } = req.params;

        const areaRecord = await areaServiceInstance.getArea(parseInt(area_id));

        res.status(200).json({ message: 'area obtained', data: areaRecord });
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * UPDATE AREA
   */
  route.put(
    '/:area_id',
    validate.updateArea(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/user-managment/areas endpoint with PUT Method');
      try {
        const areaServiceInstance = Container.get(AreaService);

        const { area_id } = req.params;
        const areaDTO = req.body;

        await areaServiceInstance.updateArea(parseInt(area_id), areaDTO);

        res.status(200).json({ message: 'area updated' });
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * DELETE AREA
   */
  route.delete(
    '/:area_id',
    validate.deleteArea(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/user-managment/areas endpoint with DELETE Method');
      try {
        const areaServiceInstance = Container.get(AreaService);

        const { area_id } = req.params;

        await areaServiceInstance.deleteArea(parseInt(area_id));

        res.status(200).json({ message: 'area deleted' });
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
};
