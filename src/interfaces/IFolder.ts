import { Model, BuildOptions } from 'sequelize/types';
import { ILoger } from '../types/apiRest';
export interface IFolder {
  id?: number;
  first_name: string;
  parent_id: number;
}

export interface IFolderModel extends Model<IFolder & ILoger>, IFolder, ILoger {}
export type FolderStatic = typeof Model & {
  new (values?: any, options?: BuildOptions): IFolderModel;
};
