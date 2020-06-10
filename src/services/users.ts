import { IUserInputDTO, UserStatic, IUser, ILoger, FolderStatic } from '../interfaces/IUser';
import Container, { Service, Inject } from 'typedi';
import { Logger } from 'winston';
import UtilsService from './utils';

@Service()
export default class UsersService {
  constructor(
    @Inject('userModel') private userModel: UserStatic,
    @Inject('folderModel') private folderModel: FolderStatic,
    @Inject('logger') private logger: Logger,
  ) {}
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
   * GET FOLDERS
   */
  public async getFolders() {
    try {
      const folders = await this.folderModel.findAll();
      return folders;
    } catch (error) {
      this.logger.error(`🔴 getFolders error: %o`, error);
      throw error;
    }
  }
  /**
   * GET FOLDER
   */
  public async getFolder(folder_id: number | string) {
    try {
      const folder = await this.folderModel.findByPk(folder_id);
      const childrenFolder = await this.folderModel.findAll({ where: { parent_id: folder_id } });
      return { folder, children: childrenFolder };
    } catch (error) {
      this.logger.error(`🔴 getFolder error: %o`, error);
      throw error;
    }
  }
  /**
   * CREATE FOLDER
   */
  public async createFolder(parent_id: number, name: string) {
    try {
      const existedFolders = await this.getFolders();

      existedFolders.forEach((folder: any) => {
        if (folder.name === name && folder.parent_id === parent_id) {
          name = `${name} copy`;
        }
      });

      const newFolder = await this.folderModel.create({
        parent_id,
        name,
      });

      return newFolder;
    } catch (error) {
      this.logger.error(`🔴 createFolder error: %o`, error);
      throw error;
    }
  }
  /**
   * UPDATE FOLDER
   */
  public async updateFolder(folder_id: number, data: any) {
    try {
      const existedFolders = await this.getFolders();

      const folderToEdit: any = await this.getFolder(folder_id);

      if (data.name) {
        existedFolders.forEach((folder: any) => {
          if (folder.name === data.name && folder.parent_id === folderToEdit.parent_id) {
            throw new Error(`folder name already exists in this level`);
          }
        });
      }

      const updatedFolder = await this.folderModel.update({ ...data }, { where: { id: folder_id } });

      return updatedFolder;
    } catch (error) {
      this.logger.error(`🔴 createFolder error: %o`, error);
      throw error;
    }
  }
  /**
   * DELETE FOLDER
   */
  public async deleteFolder(folder_id: number) {
    try {
      const { count: thereIsUsersInside } = await this.userModel.findAndCountAll({ where: { folder_id } });
      const { count: thereIsFoldersInside } = await this.folderModel.findAndCountAll({
        where: { parent_id: folder_id },
      });

      if (thereIsUsersInside > 0 || thereIsFoldersInside) {
        throw new Error('You can not delete this folder with users or folders linked to itself');
      }

      await this.folderModel.destroy({ where: { id: folder_id } });

      return 'user deleted successfully';
    } catch (error) {
      this.logger.error(`🔴 deleteFolder error: %o`, error);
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
