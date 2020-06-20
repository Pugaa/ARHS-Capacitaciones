import { UserStatic, IUser, IUserInputDTO } from '../interfaces/IUser';
import Container, { Service, Inject } from 'typedi';
import bcrypt from 'bcrypt';
import { Logger } from 'winston';
import UtilsService from './utils';
import { ILoger } from '../types/apiRest';
import { FolderStatic } from '../interfaces/IFolder';
import { Op } from 'sequelize';

@Service()
export default class UsersService {
  constructor(
    @Inject('userModel') private userModel: UserStatic,
    @Inject('folderModel') private folderModel: FolderStatic,
    @Inject('logger') private logger: Logger,
    private utilsServiceInstance = Container.get(UtilsService),
  ) {}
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
      /**
       * If paginated is true, that means that limit and page params exists and returns the users paginated
       */
      if (paginated) {
        let paginatePaylod: any = {
          model: this.userModel,
          page,
          limit,
          findAttributes: {},
        };
        /**
         * Checks if you want users of a specific folder
         */
        if (folder) {
          /**
           * Checking the users inside the folders where has as parent the folder attribure
           */
          /* equals 1 means that wants to require the root, therefore return all the users */
          if (folder !== 1) {
            // Returns all the folders where their parent is the folder id
            const record = await this.folderModel.findAll({
              attributes: ['id'],
              where: { parent_id: folder },
            });
            // If this is 0 means that the current folder has children, so the service has to return the users of the children
            if (record.length !== 0) {
              //Here, I created de object that'll be in the db consult, where I define the children ids to get the users
              const folderIds: Array<any> = record;
              const whereInstance: any = folderIds.map((el: any) => {
                return { folder_id: el.id };
              });

              paginatePaylod = {
                ...paginatePaylod,
                findAttributes: {
                  ...paginatePaylod.findAttributes,
                  where: {
                    [Op.or]: [...whereInstance],
                  },
                },
              };
            }
            //Means that the current folder doesn't have folder children, so it just returns the users of the id
            else {
              paginatePaylod = {
                ...paginatePaylod,
                findAttributes: {
                  ...paginatePaylod.findAttributes,
                  where: {
                    folder_id: folder,
                  },
                },
              };
            }
          }
        }
        /**
         * At this point the result will returned paginated, but here, will define if it`ll be sorted
         */
        if (order && orderBy) {
          paginatePaylod = {
            ...paginatePaylod,
            findAttributes: {
              ...paginatePaylod.findAttributes,
              order: [[orderBy, order.toUpperCase()]],
            },
          };
        }

        users = await this.utilsServiceInstance.paginatedResults(paginatePaylod);

        return { data: users };
        /**
         * if this the results won't be paginated
         */
      } else {
        let users = {};
        let paginatePaylod: any = {};
        /**
         * If folder value exists, returns the users linked to the folder
         */
        if (folder) {
          /* equals 1 means that wants to require the root, therefore return all the users */
          if (folder !== 1) {
            paginatePaylod = {
              ...paginatePaylod,
              where: {
                ...paginatePaylod.where,
                folder_id: folder === 1 ? null : folder,
              },
            };
          }
        }
        /**
         * If order and orderBy add the parameters
         */
        if (order && orderBy) {
          paginatePaylod = {
            ...paginatePaylod,
            order: [[orderBy, order.toUpperCase()]],
          };
        }

        users = await this.userModel.findAll(paginatePaylod);

        return { data: users };
      }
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
      const user = await this.userModel.findOne({ where: { id: userId } });

      return user;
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

      const salt = await bcrypt.genSalt();
      const hashedPassword = await bcrypt.hash(userInputDTO.password, salt);

      const userRecord = await this.userModel.create({
        ...userInputDTO,
        password: hashedPassword,
      });

      return { user: userRecord, message: 'user created successfully' };
    } catch (e) {
      this.logger.error(`🔴 createUser error: ${e}`);
      throw e;
    }
  }
  /**
   * UPDATE USER
   */
  public async updateUser(userId: string, userData: IUser): Promise<any> {
    try {
      await this.userModel.update({ ...userData }, { where: { id: userId } });

      return 'user updated successfully';
    } catch (error) {
      this.logger.error(`🔴 updateUser error: %o`, error);
      throw error;
    }
  }
  /**
   * DELETE USER
   */
  public async deleteUser(userId: number): Promise<string> {
    try {
      await this.userModel.destroy({ where: { id: userId } });

      return 'user deleted successfully';
    } catch (error) {
      this.logger.error(`🔴 deleteUser error: %o`, error);
      throw error;
    }
  }
  /**
   * SEARCH USER
   */
  public async searchUser(
    query: string,
    searhBy: Array<string>,
    searchLimit: number,
    folderId: number | null,
  ): Promise<any> {
    try {
      // const searchUserParams: any = {
      //   where: {
      //     [Op.or]: searhBy.map((el: any) => {
      //       return {
      //         [el]: {
      //           [Op.like]: `%${query}%`,
      //         },
      //       };
      //     }),
      //   },
      //   limit: searchLimit,
      // };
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
            // {
            //   [Op.or]: [{ folder_id: 1 }],
            // },
          ],
        },
        limit: searchLimit,
      };

      //If folder exist insert the condition
      if (folderId) {
        // If equals 1 means that is the root
        if (folderId !== 1) {
          // Returns all the folders where their parent is the folder id
          const record = await this.folderModel.findAll({
            attributes: ['id'],
            where: { parent_id: folderId },
          });
          // If this is 0 means that the current folder has children, so the service has to return the users of the children
          if (record.length !== 0) {
            //Here, I created de object that'll be in the db consult, where I define the children ids to get the users
            const folderIds: Array<any> = record;
            const whereInstance: any = folderIds.map((el: any) => {
              return { folder_id: el.id };
            });

            searchUserParams.where[Op.and].push({ [Op.or]: [...whereInstance] });
          } else {
            searchUserParams.where = {
              ...searchUserParams.where,
              folder_id: folderId,
            };
          }
        }
      }

      const results = await this.userModel.findAll(searchUserParams);

      return results;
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
