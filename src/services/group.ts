import { GroupStatic } from '../interfaces/IGroup';
import { UserStatic } from '../interfaces/IUser';
import { Service, Inject } from 'typedi';
import { Logger } from 'winston';

@Service()
export default class FolderService {
  constructor(
    @Inject('userModel') private userModel: UserStatic,
    @Inject('groupModel') private groupModel: GroupStatic,
    @Inject('logger') private logger: Logger,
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
}
