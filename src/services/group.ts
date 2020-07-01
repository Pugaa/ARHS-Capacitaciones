import Container, { Service, Inject } from 'typedi';
import { GroupStatic, UserGroupStatic, IGroup, IGroupModel } from '../interfaces/IGroup';
import { UserStatic } from '../interfaces/IUser';
import { Logger } from 'winston';
import UtilsService from './utils';
import { Sequelize, Op } from 'sequelize';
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

  public async getGroups(): Promise<any> {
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
        WHERE team.deleted_at IS NULL
        GROUP BY team.id
      `);
      return record;
    } catch (error) {
      this.logger.error(`🔴 getGroups error: %o`, error);
      throw error;
    }
  }
  public async createGroup(groupDTO: IGroup): Promise<any> {
    try {
      await this.groupModel.create({ ...groupDTO });
      return 'group created successfully';
    } catch (error) {
      this.logger.error(`🔴 createGroup error: %o`, error);
      throw error;
    }
  }
  public async getUsersByGroup({
    groupId,
    justIds,
    paginated,
    order,
    orderBy,
  }: {
    groupId: number;
    justIds: boolean;
    paginated: { status: boolean; page: number | null | undefined; limit: number | null | undefined };
    order: string | null | undefined;
    orderBy: string | null | undefined;
  }): Promise<any> {
    try {
      if (justIds) {
        let usersId = await this.userGroupModel.findAll({ where: { team_id: groupId }, attributes: ['user_id'] });
        usersId = usersId.map((el: any) => el.user_id);
        return usersId;
      }

      const { count: usersCount } = await this.userGroupModel.findAndCountAll({
        where: { team_id: groupId },
      });

      const groupWithUsersPayload: any = {
        where: { id: groupId },
        include: [
          {
            association: 'members',
            attributes: ['id', 'first_name', 'last_name', 'job_title', 'photo'],
            through: {
              attributes: [],
            },
          },
        ],
        // group: ['members.id'],
      };

      if (order && orderBy) {
        groupWithUsersPayload.order = [['members', orderBy as string, order.toUpperCase()]];
      }

      if (paginated.status) {
        const payloadPagination = {
          model: this.groupModel,
          page: paginated.page as number,
          limit: paginated.limit as number,
          totalItems: usersCount as number,
          findAttributes: {},
          justMeta: true,
        };
        const paginationMeta = await this.utilsServiceInstance.paginatedResults(payloadPagination);

        const usersPaginatedRecord = await this.groupModel.findOne(groupWithUsersPayload);

        return {
          ...paginationMeta,
          members: usersPaginatedRecord.dataValues.members.slice(paginationMeta.meta.start, paginationMeta.meta.end),
        };
      }

      const usersRecord = await this.groupModel.findOne(groupWithUsersPayload);

      return usersRecord;
    } catch (error) {
      this.logger.error(`🔴 getUsersByGroup error: %o`, error);
      throw error;
    }
  }
  public async getGroup(groupID: number): Promise<any> {
    try {
      const { count: totalMembers } = await this.userGroupModel.findAndCountAll({ where: { team_id: groupID } });
      const groupsRecord = await this.groupModel.findOne({
        where: { id: groupID },
      });
      return { ...groupsRecord.dataValues, total_members: totalMembers };
    } catch (error) {
      this.logger.error(`🔴 getGroup error: %o`, error);
      throw error;
    }
  }
  public async updateGroup(id: number, group: IGroup): Promise<any> {
    try {
      await this.groupModel.update({ ...group }, { where: { id } });
      return 'group updated successfully';
    } catch (error) {
      this.logger.error(`🔴 updateGroup error: %o`, error);
      throw error;
    }
  }
  public async deleteGroup(id: number): Promise<any> {
    try {
      await this.groupModel.destroy({ where: { id } });
      return 'group deleted successfully';
    } catch (error) {
      this.logger.error(`🔴 deleteGroup error: %o`, error);
      throw error;
    }
  }
  public async assignUsersToGroup(group_id: number, users_id: Array<number>): Promise<any> {
    try {
      const groupUsersRecord = await this.userGroupModel.findAll({
        attributes: ['user_id'],
        where: { team_id: group_id },
      });

      const usersGroupId = groupUsersRecord.map((el: any) => el.user_id);

      for (const el of users_id) {
        const isUserAlreadyUp = usersGroupId.includes(el);
        if (!isUserAlreadyUp) {
          await this.userGroupModel.create({ user_id: el, team_id: group_id });
        }
      }

      return 'users assigned in the group';
    } catch (error) {
      this.logger.error(`🔴 getGroupUsers error: %o`, error);
      throw error;
    }
  }
  public async searchUserFromGroup(
    groupId: number,
    query: string,
    searchLimit: number,
    searchBy: Array<string>,
  ): Promise<any> {
    try {
      const record = await this.userModel.findAll({
        attributes: ['id', 'first_name', 'last_name', 'job_title', 'photo'],
        include: [
          {
            association: 'crew',
            attributes: [],
            where: {
              id: groupId,
            },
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
      return record;
    } catch (error) {
      this.logger.error(`🔴 searchUserFromGroup error: %o`, error);
      throw error;
    }
  }
  public async deleteUserFromGroup(groupId: number, usersId: Array<number>): Promise<any> {
    try {
      for (const userId of usersId) {
        await this.userGroupModel.destroy({
          where: {
            [Op.and]: [{ team_id: groupId }, { user_id: userId }],
          },
        });
      }
      return 'user from group deleted successfully';
    } catch (error) {
      this.logger.error(`🔴 deleteUserFromGroup error: %o`, error);
      throw error;
    }
  }
}
