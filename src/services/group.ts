import Container, { Service, Inject } from 'typedi';
import { GroupStatic, UserGroupStatic, IGroup, IGroupModel } from '../interfaces/IGroup';
import { UserStatic } from '../interfaces/IUser';
import { Logger } from 'winston';
import UtilsService from './utils';

@Service()
export default class FolderService {
  constructor(
    @Inject('userModel') private userModel: UserStatic,
    @Inject('groupModel') private groupModel: GroupStatic,
    @Inject('userGroupModel') private userGroupModel: UserGroupStatic,
    @Inject('logger') private logger: Logger,
    private utilsServiceInstance = Container.get(UtilsService),
  ) {}

  public async getGroups(): Promise<any> {
    try {
      const groupsRecord = await this.groupModel.findAll();
      return groupsRecord;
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
      const groupsRecord = await this.groupModel.findOne({
        where: { id: groupID },
      });
      if (!groupsRecord) {
        throw new Error('group not found');
      }
      return groupsRecord;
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
}
