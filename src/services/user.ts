import { UserStatic, IUser, IUserInputDTO } from '../interfaces/IUser';
import Container, { Service, Inject } from 'typedi';
import bcrypt from 'bcrypt';
import { Logger } from 'winston';
import UtilsService from './utils';
import { ILoger, IPaginationOrder } from '../types/apiRest';
import { FolderStatic } from '../interfaces/IFolder';
import { Op } from 'sequelize';

@Service()
export default class UserService {
  constructor(
    @Inject('userModel') private userModel: UserStatic,
    @Inject('folderModel') private folderModel: FolderStatic,
    @Inject('logger') private logger: Logger,
    private utilsServiceInstance = Container.get(UtilsService),
  ) {}
  /**
   * GET USERS
   */
  public async getUsers(options: IPaginationOrder): Promise<any> {
    try {
      const petitionPayload: any = {};
      /**
       * Adding order params
       */
      if (options.order && options.order_by) {
        petitionPayload.order = [[options.order_by, options.order.toUpperCase()]];
      }
      /**
       * Adding pagination params
       */
      if (options.page && options.limit) {
        const paginatedResults = await this.utilsServiceInstance.paginatedResults({
          model: this.userModel,
          page: options.page,
          limit: options.limit,
          findAttributes: petitionPayload,
        });
        return paginatedResults;
      }

      const usersRecord = await this.userModel.findAll(petitionPayload);

      return usersRecord;
    } catch (error) {
      this.logger.error(`🔴 getUsers error: %o`, error);
      throw error;
    }
  }
  /**
   * GET USER
   */
  public async getUser(userId: number): Promise<{ data: any }> {
    try {
      const userRecord = await this.userModel.findOne({
        attributes: {
          exclude: ['createdAt', 'updatedAt', 'deletedAt', 'RoleId', 'FolderId'],
        },
        where: { id: userId },
      });

      return userRecord;
    } catch (error) {
      this.logger.error(`🔴 getUser error: %o`, error);
      throw error;
    }
  }
  /**
   * CREATE USER
   */
  public async createUser(userInputDTO: IUserInputDTO): Promise<{ user: IUser & ILoger; message: string }> {
    try {
      const userFolder = userInputDTO.folder_id;

      // if it's not the root folder check if the folder id has folder children
      if (parseInt(userFolder) !== 1) {
        const { count: folderHasFolderChildren } = await this.folderModel.findAndCountAll({
          where: { parent_id: userFolder },
        });
        if (folderHasFolderChildren !== 0) {
          throw new Error('you only can create a user in a folder without folder children');
        }
      }

      /**
       * Creating the salt to protect the password
       */
      const salt = await bcrypt.genSalt();
      const hashedPassword = await bcrypt.hash(userInputDTO.password, salt);

      await this.userModel.create({
        ...userInputDTO,
        password: hashedPassword,
      });

      /**
       * getting user created
       */
      const userCreatedRecord = await this.userModel.findOne({
        attributes: {
          exclude: ['createdAt', 'deletedAt', 'updatedAt', 'RoleId', 'FolderId'],
        },
        where: { [Op.and]: [{ username: userInputDTO.username }, { email: userInputDTO.email }] },
      });

      return { user: userCreatedRecord, message: 'user created successfully' };
    } catch (e) {
      this.logger.error(`🔴 createUser error: ${e}`);
      throw e;
    }
  }
  /**
   * UPDATE USER
   */
  public async updateUser(userId: number, userDTO: IUserInputDTO): Promise<any> {
    try {
      await this.userModel.update({ ...userDTO }, { where: { id: userId } });

      return { message: 'user updated successfully' };
    } catch (error) {
      this.logger.error(`🔴 updateUser error: %o`, error);
      throw error;
    }
  }
  /**
   * DELETE USER
   */
  public async deleteUser(userId: number): Promise<any> {
    try {
      await this.userModel.destroy({ where: { id: userId } });

      return { message: 'user deleted successfully' };
    } catch (error) {
      this.logger.error(`🔴 deleteUser error: %o`, error);
      throw error;
    }
  }
  /**
   * SEARCH USER
   */
  public async searchUser(query: string, searhBy: Array<string>, searchLimit: number): Promise<any> {
    try {
      const searchUserParams: any = {
        where: {
          [Op.and]: [
            {
              [Op.or]: searhBy.map((el: any) => {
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
      };

      const searchResult = await this.userModel.findAll(searchUserParams);

      return searchResult;
    } catch (error) {
      this.logger.error(`🔴 searchUser error: %o`, error);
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
