import { UserStatic, IUser } from '../interfaces/IUser';
import Container, { Service, Inject } from 'typedi';
import { Logger } from 'winston';
import UtilsService from './utils';
import { ILoger } from '../types/apiRest';

@Service()
export default class UsersService {
  constructor(@Inject('userModel') private userModel: UserStatic, @Inject('logger') private logger: Logger) {}
  /**
   * GET USERS
   */
  public async getUsers({
    paginated,
    folder,
    page,
    limit,
  }: {
    paginated: boolean;
    folder: number;
    page: number;
    limit: number;
  }): Promise<{ data: any }> {
    let users = {};
    try {
      if (paginated) {
        const utilsServiceInstance = Container.get(UtilsService);
        users = await utilsServiceInstance.paginatedResults({
          model: this.userModel,
          page,
          limit,
          findAttributes: { where: { folder_id: folder } },
        });
        return { data: users };
      } else {
        return { data: {} };
      }
    } catch (error) {
      this.logger.error(`🔴 getUsers error: %o`, error);
      throw error;
    }
  }
  /**
   * DEVELOPER METHOD TO LOAD MULTIPLE USERS
   */
  public async createMultipleUsers(users: IUser & ILoger[]) {
    // eslint-disable-next-line no-useless-catch
    try {
      users.forEach(async (user) => {
        await this.userModel.create({ ...user });
      });
      return 'SUCCESS';
    } catch (error) {
      throw error;
    }
  }
}
