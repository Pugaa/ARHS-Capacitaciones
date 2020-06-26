import { Model, BuildOptions } from 'sequelize/types';
import { ILoger } from '../types/apiRest';
export interface IGroup {
  id?: number;
  name: string;
  description?: number;
  thumbnail?: string;
  is_active: boolean;
}

export interface IGroupModel extends Model<IGroup & ILoger>, IGroup, ILoger {}
export type GroupStatic = typeof Model & {
  new (values?: any, options?: BuildOptions): IGroupModel;
};
