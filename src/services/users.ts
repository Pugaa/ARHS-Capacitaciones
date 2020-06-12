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
    order,
    orderBy,
  }: {
    paginated: boolean;
    folder: number;
    page: number;
    limit: number;
    order: string;
    orderBy: string;
  }): Promise<{ data: any }> {
    let users = {};
    try {
      if (paginated) {
        const utilsServiceInstance = Container.get(UtilsService);
        let paginatePaylod: any = {
          model: this.userModel,
          page,
          limit,
          findAttributes: { where: { folder_id: folder } },
        };
        if (order && orderBy) {
          paginatePaylod = {
            ...paginatePaylod,
            findAttributes: {
              ...paginatePaylod.findAttributes,
              order: [[orderBy, order.toUpperCase()]],
            },
          };
        }
        console.log('💊', paginatePaylod);

        users = await utilsServiceInstance.paginatedResults(paginatePaylod);
        return { data: users };
      } else {
        let users = {};
        if (folder) {
          if (order && orderBy) {
            users = await this.userModel.findAll({
              where: { folder_id: folder },
              order: [[orderBy, order.toUpperCase()]],
            });
          } else {
            users = await this.userModel.findAll({ where: { folder_id: folder } });
          }
        } else {
          if (order && orderBy) {
            users = await this.userModel.findAll({
              order: [[orderBy, order.toUpperCase()]],
            });
          } else {
            users = await this.userModel.findAll();
          }
        }
        return { data: users };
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
