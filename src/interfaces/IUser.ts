import { Model, BuildOptions } from 'sequelize/types';
import { ILoger } from '../types/apiRest';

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
  folder_id: string;
}

// export interface ILoger {
//   created_at: Date;
//   created_by: number;
//   updated_at: Date;
//   updated_by: number;
//   deleted_at: Date;
//   deleted_by: number;
// }

export interface IUserInputDTO {
  id?: number;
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
  folder_id: string;
}

export interface IUserModel extends Model<IUser & ILoger>, IUser, ILoger {}

export class User extends Model<IUserModel & IUser> {}

export type UserStatic = typeof Model & {
  new (values?: any, options?: BuildOptions): IUserModel;
};
