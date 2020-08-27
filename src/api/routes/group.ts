import { Router } from 'express';
import { Container } from 'typedi';
import { Logger } from 'winston';
import GroupService from '../../services/group';
import validate from '../validations/group';
import passport from 'passport';
import { parse } from 'path';
const route = Router();

export default (app: Router) => {
  app.use('/user-managment', route);
  /**
   * GET GROUPS
   */
  route.get(
    '/areas/:area_id/groups',
    validate.getGroups(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/user-managment/groups endpoint with GET Method');
      try {
        const groupServiceInstance = Container.get(GroupService);
        const { area_id } = req.params;
        const groups = await groupServiceInstance.getGroups(parseInt(area_id));

        res.status(200).json(groups);
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * GET USERS UNATTACHED BY GROUP
   */
  route.get(
    '/areas/:area_id/groups/:group_id/users/unattached',
    validate.getGroupUsersUnattached(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/user-managment/groups/users/unattached endpoint with GET Method');
      try {
        const { page, limit, order, order_by } = req.query;
        const { group_id } = req.params;
        const groupServiceInstance = Container.get(GroupService);
        const users = await groupServiceInstance.getUnattachedUsersByGroup(parseInt(group_id), {
          page: parseInt(page as string),
          limit: parseInt(limit as string),
          order: order as string,
          order_by: order_by as string,
        });

        res.status(200).json(users);
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * GET USERS BY GROUP
   */
  route.get(
    '/areas/:area_id/groups/:group_id/users',
    validate.getGroupUsers(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/user-managment/groups/users endpoint with GET Method');
      try {
        const { just_ids, page, limit, order, order_by } = req.query;
        const { group_id } = req.params;
        const groupServiceInstance = Container.get(GroupService);
        const users = await groupServiceInstance.getUsersByGroup(parseInt(group_id), {
          page: parseInt(page as string),
          limit: parseInt(limit as string),
          order: order as string,
          order_by: order_by as string,
          just_ids: Boolean(just_ids),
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
  route.post(
    '/areas/:area_id/groups',
    validate.createGroup(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/groups/ endpoint with POST Method');
      try {
        const { area_id } = req.params;
        const groupDTO = req.body;

        groupDTO.area_id = area_id;

        const groupServiceInstance = Container.get(GroupService);
        const createGroupResponse = await groupServiceInstance.createGroup(groupDTO);
        res.status(200).json(createGroupResponse);
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * GET GROUP
   */
  route.get(
    '/areas/:area_id/groups/:group_id',
    validate.getGroup(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/user-managment/groups/group endpoint with GET Method');
      try {
        const { group_id: groupId } = req.params;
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
    '/areas/:area_id/groups/:group_id',
    validate.updateGroup(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/user-managment/groups/{id} endpoint with PUT Method');
      try {
        const { group_id: groupId } = req.params;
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
    '/areas/:area_id/groups/:group_id',
    validate.deleteGroup(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/user-managment/groups/{id} endpoint with PUT Method');
      try {
        const { group_id: groupId } = req.params;
        const groupServiceInstance = Container.get(GroupService);
        const serviceResponse = await groupServiceInstance.deleteGroup(parseInt(groupId));
        res.status(200).json(serviceResponse);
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
    '/areas/:area_id/groups/:group_id/users/:user_id',
    validate.deleteUserFromGroup(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/groups/users/ endpoint with DELETE Method');
      try {
        const { group_id: groupId, user_id: userId } = req.params;
        const groupServiceInstance = Container.get(GroupService);
        const serviceMessage = await groupServiceInstance.deleteUserFromGroup(parseInt(groupId), parseInt(userId));
        res.status(200).json({ message: serviceMessage });
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
  /**
   * DELETE USERS FROM GROUP
   */
  route.post(
    '/areas/:area_id/groups/:group_id/users/delete-requests',
    validate.deleteUsersFromGroup(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/groups/users/ endpoint with DELETE Method');
      try {
        const { group_id: groupId } = req.params;
        const { data: userIds } = req.body;
        const groupServiceInstance = Container.get(GroupService);
        const serviceRes = await groupServiceInstance.deleteUsersFromGroup(parseInt(groupId), userIds);
        res.status(200).json(serviceRes);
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
    '/areas/:area_id/groups/:group_id/users/search',
    validate.searchUserFromGroup(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/groups/users endpoint with GET Method');
      try {
        const { q, search_limit, search_by } = req.query;
        const { group_id } = req.params;
        const searchBy: Array<string> = (search_by as string).split(',');
        const groupServiceInstance = Container.get(GroupService);
        const searchResult = await groupServiceInstance.searchUserFromGroup(
          parseInt(group_id as string),
          q as string,
          parseInt(search_limit as string),
          searchBy,
        );
        res.status(200).json(searchResult);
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
    '/areas/:area_id/groups/:group_id/users',
    validate.assignUserToGroup(),
    passport.authenticate('jwt', { session: false }),
    async (req, res, next) => {
      const logger: Logger = Container.get('logger');
      logger.debug('🔵 Calling /api/groups/users endpoint with POST Method');
      try {
        const { group_id } = req.params;
        const { users_id } = req.body;
        const groupServiceInstance = Container.get(GroupService);
        const searchResult = await groupServiceInstance.assignUsersToGroup(parseInt(group_id), users_id);
        res.status(200).json(searchResult);
      } catch (error) {
        logger.error(`🔴 Error: %o`, error);
        return next(error);
      }
    },
  );
};
