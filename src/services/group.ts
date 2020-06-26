import Container, { Service, Inject } from 'typedi';
import { GroupStatic, UserGroupStatic, IGroup } from '../interfaces/IGroup';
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
