import { Router } from 'express';
import { Container } from 'typedi';
import { Logger } from 'winston';
import GroupService from '../../services/group';
import validate from '../validations/group';
import passport from 'passport';
const route = Router();

export default (app: Router) => {
  app.use('/groups', route);
  /**
   * GET GROUPS
   */
  route.get('/', passport.authenticate('jwt', { session: false }), async (req, res, next) => {
    const logger: Logger = Container.get('logger');
    logger.debug('🔵 Calling /api/groups/ endpoint with GET Method');
    try {
      const groupServiceInstance = Container.get(GroupService);
      const users = await groupServiceInstance.getGroups();

      res.status(200).json(users);
    } catch (error) {
      logger.error(`🔴 Error: %o`, error);
      return next(error);
    }
  });
  /**
   * GET USERS BY GROUP
   */
  route.get(
    '/users',
    validate.getGroupUsers(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/groups/users endpoint with GET Method');
      try {
        const { group_id, just_ids, page, limit, order, order_by } = req.query;
        const groupServiceInstance = Container.get(GroupService);
        const users = await groupServiceInstance.getUsersByGroup({
          groupId: parseInt(group_id as string),
          justIds: Boolean(just_ids),
          order: order as string,
          orderBy: order_by as string,
          paginated: {
            status: page && limit ? true : false,
            page: parseInt(page as string),
            limit: parseInt(limit as string),
          },
        });

        res.status(200).json(users);
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * CREATE GROUP
   */
  route.post('/', validate.createGroup(), passport.authenticate('jwt', { session: false }), async (req, res, next) => {
    const logger: Logger = Container.get('logger');
    logger.debug('🔵 Calling /api/groups/ endpoint with POST Method');
    try {
      const groupDTO = req.body;
      const groupServiceInstance = Container.get(GroupService);
      const resMessage = await groupServiceInstance.createGroup(groupDTO);
      res.status(200).json({ message: resMessage });
    } catch (error) {
      logger.error(`🔴 Error: %o`, error);
      return next(error);
    }
  });
  /**
   * GET GROUP
   */
  route.get(
    '/group/:id',
    validate.getGroup(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/groups/group endpoint with GET Method');
      try {
        const { id: groupId } = req.params;
        const groupServiceInstance = Container.get(GroupService);
        const groupData = await groupServiceInstance.getGroup(parseInt(groupId));
        res.status(200).json({ data: groupData });
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * UPDATE GROUP
   */
  route.put(
    '/group/:id',
    validate.getGroup(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/groups/group endpoint with PUT Method');
      try {
        const { id: groupId } = req.params;
        const groupDTO = req.body;
        const groupServiceInstance = Container.get(GroupService);
        const serviceMessage = await groupServiceInstance.updateGroup(parseInt(groupId), groupDTO);
        res.status(200).json({ message: serviceMessage });
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * DELETE GROUP
   */
  route.delete(
    '/group/:id',
    validate.getGroup(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/groups/group endpoint with PUT Method');
      try {
        const { id: groupId } = req.params;
        const groupServiceInstance = Container.get(GroupService);
        const serviceMessage = await groupServiceInstance.deleteGroup(parseInt(groupId));
        res.status(200).json({ message: serviceMessage });
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * DELETE USER FROM GROUP
   */
  route.delete(
    '/users/:id',
    validate.deleteUsersFromGroup(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/groups/users/ endpoint with DELETE Method');
      try {
        const { id: groupId } = req.params;
        const { users_id } = req.body;
        const groupServiceInstance = Container.get(GroupService);
        const serviceMessage = await groupServiceInstance.deleteUserFromGroup(parseInt(groupId), users_id);
        res.status(200).json({ message: serviceMessage });
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * SEARCH USER FROM GROUP
   */
  route.get(
    '/users/search',
    validate.searchUserFromGroup(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/groups/users endpoint with GET Method');
      try {
        const { group_id, q, search_limit, search_by } = req.query;
        const searchBy: Array<string> = (search_by as string).split(',');
        const groupServiceInstance = Container.get(GroupService);
        const groups = await groupServiceInstance.searchUserFromGroup(
          parseInt(group_id as string),
          q as string,
          parseInt(search_limit as string),
          searchBy,
        );
        res.status(200).json({ data: groups });
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * ASSING USERS TO GROUP
   */
  route.post(
    '/users',
    validate.assignUserToGroup(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/groups/users endpoint with POST Method');
      try {
        const { group_id, users_id } = req.body;
        const groupServiceInstance = Container.get(GroupService);
        const message = await groupServiceInstance.assignUsersToGroup(group_id, users_id);
        res.status(200).json({ message });
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
};
