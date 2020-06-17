import { Router } from 'express';
import { Container } from 'typedi';
import { Logger } from 'winston';
import FoldersService from '../../services/folders';
import validate from '../validations/folders';
import passport from 'passport';
const route = Router();

export default (app: Router) => {
  app.use('/folders', route);
  /**
   * GET FOLDERS & GET FOLDER
   */
  route.get('/', validate.getFolder(), passport.authenticate('jwt', { session: false }), async (req, res, next) => {
    const logger: Logger = Container.get('logger');
    logger.debug('🔵 Calling /api/folders/folders endpoint with GET Method');
    try {
      const { folder_id, as_a_tree, as_ant_structure, just_folders_without_children } = req.query;
      let folders: any;
      if (just_folders_without_children) {
        const foldersServiceInstance = Container.get(FoldersService);
        folders = await foldersServiceInstance.getFolders(false, false, true);
        res.json(folders);
      }
      if (folder_id) {
        const foldersServiceInstance = Container.get(FoldersService);
        const folder = await foldersServiceInstance.getFolder(parseInt(folder_id as string));
        res.json(folder);
      } else {
        const foldersServiceInstance = Container.get(FoldersService);
        if (as_a_tree) {
          if (as_ant_structure) {
            folders = await foldersServiceInstance.getFolders(true, true);
          } else {
            folders = await foldersServiceInstance.getFolders(true);
          }
        } else {
          folders = await foldersServiceInstance.getFolders(false);
        }
        res.json(folders);
      }
    } catch (error) {
      logger.error(`🔴 Error: %o`, error);
      return next(error);
    }
  });
  /**
   * CREATE NEW FOLDER
   */
  route.post('/', validate.createFolder(), passport.authenticate('jwt', { session: false }), async (req, res, next) => {
    const logger: Logger = Container.get('logger');
    logger.debug('🔵 Calling /api/folders/folders endpoint with POST Method');
    try {
      const { parent_id, name } = req.body;
      const foldersServiceInstance = Container.get(FoldersService);
      const folder = await foldersServiceInstance.createFolder(parent_id, name);
      res.json(folder);
    } catch (error) {
      logger.error(`🔴 Error: %o`, error);
      return next(error);
    }
  });
  /**
   * UPDATE FOLDER
   */
  route.put('/', validate.updateFolder(), passport.authenticate('jwt', { session: false }), async (req, res, next) => {
    const logger: Logger = Container.get('logger');
    logger.debug('🔵 Calling /api/folders/folders endpoint with PUT Method');
    try {
      const { id, data } = req.body;
      const foldersServiceInstance = Container.get(FoldersService);
      const folder = await foldersServiceInstance.updateFolder(id, data);
      res.json(folder);
    } catch (error) {
      logger.error(`🔴 Error: %o`, error);
      return next(error);
    }
  });
  /**
   * DELETE FOLDER
   */
  route.delete(
    '/',
    validate.deleteFolder(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/folders/folders endpoint with DELETE Method');
      try {
        const { id } = req.body;
        const foldersServiceInstance = Container.get(FoldersService);
        const folder = await foldersServiceInstance.deleteFolder(id as number);
        res.json(folder);
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
};
