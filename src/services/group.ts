import Container, { Service, Inject } from 'typedi';
import { GroupStatic, UserGroupStatic, IGroup, IGroupModel, IGroupDTO } from '../interfaces/IGroup';
import { UserStatic } from '../interfaces/IUser';
import { Logger } from 'winston';
import UtilsService from './utils';
import { Sequelize, Op } from 'sequelize';
import { IPaginationOrder } from '../types/apiRest';
@Service()
export default class FolderService {
  constructor(
    @Inject('userModel') private userModel: UserStatic,
    @Inject('pool') private pool: Sequelize,
    @Inject('groupModel') private groupModel: GroupStatic,
    @Inject('userGroupModel') private userGroupModel: UserGroupStatic,
    @Inject('logger') private logger: Logger,
    private utilsServiceInstance = Container.get(UtilsService),
  ) {}

  /**
   * Get groups
   */
  public async getGroups(areaID: number): Promise<any> {
    try {
      const [record] = await this.pool.query(`
        SELECT
          team.id AS id,
          team.name AS name,
          team.description AS description,
          team.thumbnail AS thumbnail,
          team.is_active AS is_active,
          COUNT(user.id) AS total_users
        FROM team
        LEFT JOIN user_team ON user_team.team_id = team.id
        LEFT JOIN user ON user_team.user_id = user.id
        WHERE team.deleted_at IS NULL AND team.area_id = '${areaID}'
        GROUP BY team.id
      `);
      return record;
    } catch (error) {
      this.logger.error(`🔴 getGroups error: %o`, error);
      throw error;
    }
  }
  /**
   * Create Group
   */
  public async createGroup(groupDTO: IGroup): Promise<any> {
    try {
      const createdGroup = await this.groupModel.create({ ...groupDTO });
      return { data: createdGroup, message: 'group created successfully' };
    } catch (error) {
      this.logger.error(`🔴 createGroup error: %o`, error);
      throw error;
    }
  }
  /**
   * Get group users
   */
  public async getUsersByGroup(groupId: number, options: IPaginationOrder & { just_ids?: boolean }): Promise<any> {
    try {
      /**
       * If just need the ids, handle it
       */
      if (options.just_ids) {
        let userIds = await this.userGroupModel.findAll({ where: { team_id: groupId }, attributes: ['user_id'] });
        userIds = userIds.map((el: any) => el.user_id);
        return userIds;
      }

      /*
        SELECT user.id, user.first_name FROM user
        INNER JOIN user_team ON user.id = user_team.user_id
        WHERE user_team.team_id = 3
      */

      let petitionPayload: any = {
        attributes: ['id', 'first_name', 'last_name', 'photo', 'email'],
        include: [
          {
            association: 'crew',
            attributes: [],
            where: { id: groupId },
            through: {
              attributes: [],
            },
          },
          {
            association: 'job_title',
            attributes: ['title'],
          },
        ],
      };

      if (options?.order && options?.order_by) {
        petitionPayload = {
          ...petitionPayload,
          order: [[options.order_by, options.order.toUpperCase()]],
        };
      }

      /**
       * Adding pagination properties
       */
      if (options?.page && options?.limit) {
        const paginationRecord = await this.utilsServiceInstance.paginatedResults({
          model: this.userModel,
          page: options.page,
          limit: options.limit,
          findAttributes: petitionPayload,
        });
        return { data: paginationRecord };
      }

      const groupUsersRecord = await this.userModel.findAll(petitionPayload);
      return { data: groupUsersRecord };
    } catch (error) {
      this.logger.error(`🔴 getUsersByGroup error: %o`, error);
      throw error;
    }
  }
  /**
   * Get users unattached to group
   */
  public async getUnattachedUsersByGroup(groupId: number, options: IPaginationOrder): Promise<any> {
    try {
      /*
        SELECT `user`.id, `user`.first_name, `user_team`.team_id
        FROM `user`
        LEFT JOIN `user_team` ON `user_team`.user_id = `user`.id
        WHERE `user`.id NOT IN (
          SELECT `user`.id
          FROM `user`
          LEFT JOIN `user_team` ON `user_team`.user_id = `user`.id
          WHERE team_id IN (1)
        )
      */

      let petitionPayload: any = {
        attributes: ['id', 'first_name', 'last_name', 'photo', 'email'],
        include: [
          {
            association: 'crew',
            attributes: [],

            through: {
              attributes: [],
            },
          },
          {
            association: 'job_title',
            attributes: ['title'],
          },
        ],
        where: {
          id: {
            [Op.notIn]: [
              Sequelize.literal(`
               SELECT \`user\`.id
                FROM \`user\`
                LEFT JOIN \`user_team\` ON \`user_team\`.user_id = \`user\`.id
                WHERE team_id IN (${groupId})
            `),
            ],
          },
        },
      };

      if (options?.order && options?.order_by) {
        petitionPayload = {
          ...petitionPayload,
          order: [[options.order_by, options.order.toUpperCase()]],
        };
      }

      /**
       * Adding pagination properties
       */
      if (options?.page && options?.limit) {
        const paginationRecord = await this.utilsServiceInstance.paginatedResults({
          model: this.userModel,
          page: options.page,
          limit: options.limit,
          findAttributes: petitionPayload,
        });
        return { data: paginationRecord };
      }

      const groupUsersRecord = await this.userModel.findAll(petitionPayload);
      return { data: groupUsersRecord };
    } catch (error) {
      this.logger.error(`🔴 getUnattachedUsersByGroup error: %o`, error);
      throw error;
    }
  }
  /**
   * Get group
   */
  public async getGroup(groupID: number): Promise<any> {
    try {
      const totalMembers = await this.userGroupModel.count({ where: { team_id: groupID } });
      const groupsRecord = await this.groupModel.findOne({
        attributes: {
          exclude: ['createdAt', 'updatedAt', 'deletedAt'],
        },
        where: { id: groupID },
      });
      return { ...groupsRecord.dataValues, total_members: totalMembers };
    } catch (error) {
      this.logger.error(`🔴 getGroup error: %o`, error);
      throw error;
    }
  }
  /**
   * Update group
   */
  public async updateGroup(groupId: number, group: IGroupDTO): Promise<any> {
    try {
      await this.groupModel.update({ ...group }, { where: { id: groupId } });
      return 'group updated successfully';
    } catch (error) {
      this.logger.error(`🔴 updateGroup error: %o`, error);
      throw error;
    }
  }
  /**
   * Delete Group
   */
  public async deleteGroup(groupId: number): Promise<any> {
    try {
      await this.groupModel.destroy({ where: { id: groupId } });
      return { message: 'group deleted successfully' };
    } catch (error) {
      this.logger.error(`🔴 deleteGroup error: %o`, error);
      throw error;
    }
  }
  public async assignUsersToGroup(groupId: number, usersId: Array<number>): Promise<any> {
    try {
      const groupUsersRecord = await this.userGroupModel.findAll({
        attributes: ['user_id'],
        where: { team_id: groupId },
      });

      const usersGroupId = groupUsersRecord.map((el: any) => el.user_id);

      for (const el of usersId) {
        const isUserAlreadyUp = usersGroupId.includes(el);
        if (!isUserAlreadyUp) {
          await this.userGroupModel.create({ user_id: el, team_id: groupId });
        }
      }

      return { message: 'users assigned in the group' };
    } catch (error) {
      this.logger.error(`🔴 getGroupUsers error: %o`, error);
      throw error;
    }
  }
  /**
   *Search group user
   */
  public async searchUserFromGroup(
    groupId: number,
    query: string,
    searchLimit: number,
    searchBy: Array<string>,
  ): Promise<any> {
    try {
      const record = await this.userModel.findAll({
        attributes: ['id', 'first_name', 'last_name', 'photo'],
        include: [
          {
            association: 'crew',
            attributes: [],
            where: {
              id: groupId,
            },
          },
          {
            association: 'job_title',
            attributes: ['title'],
          },
        ],
        where: {
          [Op.and]: [
            {
              [Op.or]: searchBy.map((el: any) => {
                return {
                  [el]: {
                    [Op.like]: `%${query}%`,
                  },
                };
              }),
            },
          ],
        },
        limit: searchLimit,
      });
      return { data: record };
    } catch (error) {
      this.logger.error(`🔴 searchUserFromGroup error: %o`, error);
      throw error;
    }
  }
  /**
   * Delete Group user
   */
  public async deleteUserFromGroup(groupId: number, userId: number): Promise<any> {
    try {
      await this.userGroupModel.destroy({
        where: {
          [Op.and]: [{ team_id: groupId }, { user_id: userId }],
        },
      });
      return 'user from group deleted successfully';
    } catch (error) {
      this.logger.error(`🔴 deleteUserFromGroup error: %o`, error);
      throw error;
    }
  }
  /**
   * Delete Group users
   */
  public async deleteUsersFromGroup(groupId: number, usersIds: Array<number>): Promise<any> {
    try {
      for (const userId of usersIds) {
        await this.userGroupModel.destroy({
          where: {
            [Op.and]: [{ team_id: groupId }, { user_id: userId }],
          },
        });
      }
      return { message: 'users from group deleted successfully' };
    } catch (error) {
      this.logger.error(`🔴 deleteUserFromGroup error: %o`, error);
      throw error;
    }
  }
}
