import { FolderStatic } from '../interfaces/IFolder';
import { UserStatic } from '../interfaces/IUser';
import { Service, Inject } from 'typedi';
import { Logger } from 'winston';

@Service()
export default class FoldersService {
  constructor(
    @Inject('userModel') private userModel: UserStatic,
    @Inject('folderModel') private folderModel: FolderStatic,
    @Inject('logger') private logger: Logger,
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
      const existedFolders = await this.getFolders(false);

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
      const existedFolders = await this.getFolders(false);

      const folderToEdit: any = await this.getFolder(folder_id);

      if (data.name) {
        existedFolders.forEach((folder: any) => {
          if (folder.name === data.name && folder.parent_id === folderToEdit.parent_id) {
            throw new Error(`folder name already exists in this level`);
          }
        });
      }

      await this.folderModel.update({ ...data }, { where: { id: folder_id } });

      return 'folder updated';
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
}
