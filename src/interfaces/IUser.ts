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
  job_title_id?: number;
  city?: string;
  region?: string;
  hiring_date?: string;
  employee_code?: string;
  photo?: string;
  folder_id: string;
}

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
  job_title_id?: number;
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

export interface IInstructor {
  id?: number;
  user_id?: number;
  description: string;
  certificate?: string;
  is_intern: boolean;
}

export interface IInstructorDTO {
  id?: number;
  user_id: number;
  is_intern: boolean;
  description?: string;
  certificate?: string;
}

export interface IInstructorModel extends Model<IInstructor & ILoger>, IInstructor, ILoger {}

export class Instructor extends Model<IInstructorModel & IInstructor> {}

export type InstructorStatic = typeof Model & {
  new (values?: any, options?: BuildOptions): IInstructorModel;
};

export interface ISkill {
  id?: number;
  instructor_id?: number;
  title: string;
}

export interface ISkillDTO {
  id?: number;
  instructor_id: number;
  title: string;
}

export interface ISkillModel extends Model<ISkill>, ISkill {}

export class Skill extends Model<ISkillModel & ISkill> {}

export type SkillStatic = typeof Model & {
  new (values?: any, options?: BuildOptions): ISkillModel;
};

export interface IInstructorRequest {
  id?: number;
  user_id?: number;
  message: string;
  was_seen: boolean;
}

export interface IInstructorRequestDTO {
  id?: number;
  user_id: number;
  message?: string;
  was_seen?: boolean;
}

export interface IInstructorRequestModel extends Model<IInstructorRequest & ILoger>, IInstructorRequest, ILoger {}

export class InstructorRequest extends Model<IInstructorRequestModel & IInstructorRequest> {}

export type InstructorRequestStatic = typeof Model & {
  new (values?: any, options?: BuildOptions): IInstructorRequestModel;
};
