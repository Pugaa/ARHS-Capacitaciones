import { Model, BuildOptions } from 'sequelize/types';
import { ILoger } from '../types/apiRest';

// Group

export interface IGroup {
  id?: number;
  name: string;
  description?: number;
  thumbnail?: string;
  is_active: boolean;
  area_id: number;
}
export interface IGroupDTO {
  id?: number;
  name: string;
  description?: number;
  thumbnail?: string;
  is_active: boolean;
  area_id: number;
}

export interface IGroupModel extends Model<IGroup & ILoger>, IGroup, ILoger {}
export type GroupStatic = typeof Model & {
  new (values?: any, options?: BuildOptions): IGroupModel;
};

// User_Group

export interface IUserGroup {
  user_id: number;
  group_id: number;
}
export interface IUserGroupModel extends Model<IUserGroup & ILoger>, IUserGroup, ILoger {}
export type UserGroupStatic = typeof Model & {
  new (values?: any, options?: BuildOptions): IUserGroupModel;
};
