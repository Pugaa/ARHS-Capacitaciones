import { Router } from 'express';
import { Container } from 'typedi';
import { Logger } from 'winston';
import FoldersService from '../../services/folder';
import validate from '../validations/folder';
import passport from 'passport';
import { parse } from 'path';
const route = Router();

export default (app: Router) => {
  app.use('/user-managment/folders', route);
  /**
   * GET FOLDERS
   */
  route.get('', validate.getFolders(), passport.authenticate('jwt', { session: false }), async (req, res, next) => {
    const logger: Logger = Container.get('logger');
    logger.debug('🔵 Calling /api/user-managment/folders endpoint with GET Method');
    try {
      const { as_a_tree, as_ant_structure, just_folders_without_children } = req.query;

      let folders: any;

      const foldersServiceInstance = Container.get(FoldersService);

      if (just_folders_without_children) {
        folders = await foldersServiceInstance.getFolders(false, false, true);
        res.status(200).json(folders);
      }
      if (as_a_tree) {
        if (as_ant_structure) {
          folders = await foldersServiceInstance.getFolders(true, true);
        } else {
          folders = await foldersServiceInstance.getFolders(true);
        }
      } else {
        folders = await foldersServiceInstance.getFolders(false);
      }
      res.status(200).json(folders);
    } catch (error) {
      logger.error(`🔴 Error: %o`, error);
      return next(error);
    }
  });
  /**
   * GET FOLDER
   */
  route.get(
    '/:folder_id',
    validate.getFolder(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/user-managment/folders/:{folder_id} endpoint with GET Method');
      try {
        const { folder_id } = req.params;
        const foldersServiceInstance = Container.get(FoldersService);
        const folder = await foldersServiceInstance.getFolder(parseInt(folder_id as string));
        res.json(folder);
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * CREATE NEW FOLDER
   */
  route.post('', validate.createFolder(), passport.authenticate('jwt', { session: false }), async (req, res, next) => {
    const logger: Logger = Container.get('logger');
    logger.debug('🔵 Calling /api/user-managment/folders endpoint with POST Method');
    try {
      const folderDTO = req.body;
      const foldersServiceInstance = Container.get(FoldersService);
      const folder = await foldersServiceInstance.createFolder(folderDTO);
      res.json(folder);
    } catch (error) {
      logger.error(`🔴 Error: %o`, error);
      return next(error);
    }
  });
  /**
   * UPDATE FOLDER
   */
  route.put(
    '/:folder_id',
    validate.updateFolder(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/user-managment/folders/{folder_id} endpoint with PUT Method');
      try {
        const { name } = req.body;
        const { folder_id: id } = req.params;
        const foldersServiceInstance = Container.get(FoldersService);
        const folder = await foldersServiceInstance.updateFolder(parseInt(id), { name });
        res.json(folder);
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * DELETE FOLDER
   */
  route.delete(
    '/:folder_id',
    validate.deleteFolder(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/user-managment/folders/:{folder_id} endpoint with DELETE Method');
      try {
        const { folder_id } = req.params;
        const foldersServiceInstance = Container.get(FoldersService);
        await foldersServiceInstance.deleteFolder(parseInt(folder_id));
        res.sendStatus(204);
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * GET FOLDER USERS
   */
  route.get(
    '/:folder_id/users',
    validate.getFolderUsers(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/user-managment/folders/:{folder_id}/users endpoint with GET Method');
      try {
        const { folder_id } = req.params;
        const { page, limit, order, order_by } = req.query;
        const foldersServiceInstance = Container.get(FoldersService);
        const serviceResponse = await foldersServiceInstance.getFolderUsers(parseInt(folder_id), {
          page: parseInt(page as string),
          limit: parseInt(limit as string),
          order: order as string,
          order_by: order_by as string,
        });
        res.status(200).json({ data: serviceResponse });
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * SEARCH USER IN FOLDER
   */
  route.get(
    '/:folder_id/users/search',
    validate.searchFolderUsers(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/user-managment/folders/:{folder_id}/users/search endpoint with GET Method');
      try {
        const { folder_id } = req.params;
        const { query, search_by, search_limit } = req.query;

        const searchBy: Array<string> = (search_by as string).split(',');

        const foldersServiceInstance = Container.get(FoldersService);
        const serviceResponse = await foldersServiceInstance.searchUserInFolder(
          parseInt(folder_id),
          query as string,
          searchBy,
          parseInt(search_limit as string),
        );
        res.status(200).json({ message: serviceResponse });
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
};
