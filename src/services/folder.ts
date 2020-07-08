import { FolderStatic, IFolderDTO } from '../interfaces/IFolder';
import { UserStatic } from '../interfaces/IUser';
import Container, { Service, Inject } from 'typedi';
import { Logger } from 'winston';
import { IPaginationOrder } from '../types/apiRest';
import { Op } from 'sequelize';
import UtilsService from './utils';
import folder from '../api/validations/folder';

@Service()
export default class FolderService {
  constructor(
    @Inject('userModel') private userModel: UserStatic,
    @Inject('folderModel') private folderModel: FolderStatic,
    @Inject('logger') private logger: Logger,
    private utilsServiceInstance = Container.get(UtilsService),
  ) {}
  /**
   * GET FOLDERS
   */
  public async getFolders(asATree = true, asAntStructure = false, justFoldersWithoutChildren = false) {
    try {
      const folders: any = await this.folderModel.findAll();
      let enhancedFolders: any;
      if (justFoldersWithoutChildren) {
        enhancedFolders = folders.map((el: any) => el.dataValues);
        let data = enhancedFolders
          .map((el: any) => {
            const numbOfElementsWithoutRelation = enhancedFolders.filter((dir: any) => el.id !== dir.parent_id).length;
            if (numbOfElementsWithoutRelation === enhancedFolders.length) {
              return el;
            }
          })
          .filter((el: any) => el !== null && el !== undefined);
        /**
         * Inserting the root object, because the default folder will be that,
         * so it has to be added later couse in the algorithm bellow rejected it
         */
        data = [enhancedFolders.find((el: any) => el.id === 1), ...data];
        return data;
      } else if (asATree) {
        let root: any;
        if (!asAntStructure) {
          enhancedFolders = folders.map((el: any) => el.dataValues);
        } else {
          enhancedFolders = folders.map((el: any) => {
            return {
              // ...el.dataValues,
              id: el.dataValues.id,
              value: el.dataValues.id,
              key: el.dataValues.id,
              title: el.dataValues.name,
              parent_id: el.dataValues.parent_id,
              slots: {
                icon: 'icon',
              },
            };
          });
        }

        const idMapping = enhancedFolders.reduce((acc: any, el: any, i: any) => {
          acc[el.id] = i;
          return acc;
        }, {});

        enhancedFolders.forEach((el: any) => {
          // Handle the root element
          if (el.parent_id === null) {
            root = el;

            return;
          }
          // Use our mapping to locate the parent element in our data array
          const parentEl: any = enhancedFolders[idMapping[el.parent_id]];
          // Add our current el to its parent's `children` array

          parentEl.children = [...(parentEl.children || []), el];
        });

        return root;
      } else {
        return folders;
      }
    } catch (error) {
      this.logger.error(`🔴 getFolders error: %o`, error);
      throw error;
    }
  }
  /**
   * GET FOLDER
   */
  public async getFolder(folderId: number | string) {
    try {
      const folder = await this.folderModel.findByPk(folderId);
      const childrenFolder = await this.folderModel.findAll({ where: { parent_id: folderId } });
      return { folder, children: childrenFolder };
    } catch (error) {
      this.logger.error(`🔴 getFolder error: %o`, error);
      throw error;
    }
  }
  /**
   * CREATE FOLDER
   */
  public async createFolder(folderDTO: IFolderDTO) {
    try {
      const existedFolders = await this.getFolders(false);

      existedFolders.forEach((folder: any) => {
        if (folder.name === folderDTO.name && folder.parent_id === folderDTO.parent_id) {
          folderDTO.name = `${folderDTO.name} copy`;
        }
      });

      const newFolder = await this.folderModel.create({ ...folderDTO });

      return newFolder;
    } catch (error) {
      this.logger.error(`🔴 createFolder error: %o`, error);
      throw error;
    }
  }
  /**
   * UPDATE FOLDER
   */
  public async updateFolder(folderId: number, folderDTO: IFolderDTO) {
    try {
      const existedFolders = await this.getFolders(false);

      const folderToEdit: any = await this.getFolder(folderId);

      if (folderDTO.name) {
        existedFolders.forEach((folder: any) => {
          if (folder.name === folderDTO.name && folder.parent_id === folderToEdit.parent_id) {
            throw new Error(`folder name already exists in this level`);
          }
        });
      }

      await this.folderModel.update({ ...folderDTO }, { where: { id: folderId } });

      return 'folder updated';
    } catch (error) {
      this.logger.error(`🔴 createFolder error: %o`, error);
      throw error;
    }
  }
  /**
   * DELETE FOLDER
   */
  public async deleteFolder(folderId: number) {
    try {
      const { count: thereIsUsersInside } = await this.userModel.findAndCountAll({ where: { folder_id: folderId } });
      const { count: thereIsFoldersInside } = await this.folderModel.findAndCountAll({
        where: { parent_id: folderId },
      });

      if (thereIsUsersInside > 0 || thereIsFoldersInside) {
        throw new Error('You can not delete this folder with users or folders linked to itself');
      }

      await this.folderModel.destroy({ where: { id: folderId } });

      return 'user deleted successfully';
    } catch (error) {
      this.logger.error(`🔴 deleteFolder error: %o`, error);
      throw error;
    }
  }
  /**
   * GET FOLDER USERS
   */
  public async getFolderUsers(folderId: number, options?: IPaginationOrder) {
    try {
      /*
      SELECT user.first_name, folder.id FROM user
      INNER JOIN folder ON user.folder_id = folder.id
        AND folder.id = 1
        AND folder.id NOT IN (SELECT parent_id FROM folder WHERE parent_id = 1)
      */
      const folderChildrenRecord = await this.folderModel.findAll({
        // attributes: ['id'],
        where: { parent_id: folderId },
      });
      const folderChildrenIds = folderChildrenRecord.map((el: any) => el.id);
      let petitionPayload: any = {
        // attributes: ['first_name'],
        where: {
          [Op.and]: [{ folder_id: folderId }, { folder_id: { [Op.notIn]: [...folderChildrenIds] } }],
        },
      };

      /**
       * Adding order properties
       */
      if (options?.order && options?.order_by) {
        petitionPayload = {
          ...petitionPayload,
          order: [[options.order_by, options.order.toUpperCase()]],
        };
      }

      /**
       * If folderId equals 1 means is the root folder, so service returns all the users
       */
      if (folderId === 1 && options?.page && options?.limit) {
        const paginatedPayload = {
          model: this.userModel,
          page: options.page,
          limit: options.limit,
          findAttributes: {},
        };
        if (options?.order && options?.order_by) {
          paginatedPayload.findAttributes = { order: [[options.order_by, options.order.toUpperCase()]] };
        }
        const paginationRecord = await this.utilsServiceInstance.paginatedResults(paginatedPayload);
        return paginationRecord;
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
        return paginationRecord;
      }

      /**
       * Return all users if there is not options
       */
      const folderUsersRecord = await this.userModel.findAll();
      return folderUsersRecord;
    } catch (error) {
      this.logger.error(`🔴 getFolderUsers error: %o`, error);
      throw error;
    }
  }
  /**
   * SEARCH USER IN FOLDER
   */
  public async searchUserInFolder(folderId: number, query: string, searchBy: Array<string>, searchLimit: number) {
    try {
      /**
       * Look if folderId apears as parent_id in any other folder
       * If it does, the search have to be in its children
       */
      const folderChildrenRecord = await this.folderModel.findAll({
        attributes: ['id'],
        where: { parent_id: folderId },
      });
      const folderChildrenIds = folderChildrenRecord.map((el: any) => el.id);
      const petitionPayload: any = {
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
      };

      if (folderId === 1) {
        // petitionPayload.where[Op.and].push({ folder_id: folderId });
        const searchRes = await this.userModel.findAll(petitionPayload);
        return { data: searchRes };
      }

      if (folderChildrenIds.length !== 0) {
        petitionPayload.where[Op.and].push({
          [Op.or]: [{ folder_id: { [Op.in]: [...folderChildrenIds] } }, { folder_id: folderId }],
        });
        // const whereInstance: any = folderChildrenIds.map((el: any) => {
        //   return { folder_id: el.id };
        // });
        // petitionPayload.where[Op.and].push({ [Op.or]: [...whereInstance] });
      } else {
        petitionPayload.where = {
          ...petitionPayload.where,
          folder_id: folderId,
        };
      }
      const searchRes = await this.userModel.findAll(petitionPayload);

      return { data: searchRes };
    } catch (error) {
      this.logger.error(`🔴 searchUserInFolder error: %o`, error);
      throw error;
    }
  }
}
