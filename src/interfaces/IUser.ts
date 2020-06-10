import { Model, BuildOptions } from 'sequelize/types';

export interface IUser {
  id?: number;
  role_id: number;
  first_name: string;
  last_name: string;
  email: string;
  username: string;
  password: string;
  phone?: string;
  is_active: boolean;
  department?: string;
  job_title?: string;
  city?: string;
  region?: string;
  hiring_date?: string;
  employee_code?: string;
  photo?: string;
  folder_path: string;
}
export interface IFolder {
  id?: number;
  first_name: string;
  parent_id: number;
}
export interface ILoger {
  created_at: Date;
  created_by: number;
  updated_at: Date;
  updated_by: number;
  deleted_at: Date;
  deleted_by: number;
}

export interface IUserInputDTO {
  role_id: number;
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  username: string;
  phone?: string;
  is_active: boolean;
  department?: string;
  job_title?: string;
  city?: string;
  region?: string;
  hiring_date?: string;
  employee_code?: string;
  photo?: string;
  folder_path: string;
}

export interface IUserModel extends Model<IUser & ILoger>, IUser, ILoger {}
export interface IFolderModel extends Model<IFolder & ILoger>, IFolder, ILoger {}

export class User extends Model<IUserModel & IUser> {}

export type FolderStatic = typeof Model & {
  new (values?: any, options?: BuildOptions): IFolderModel;
};
export type UserStatic = typeof Model & {
  new (values?: any, options?: BuildOptions): IUserModel;
};
