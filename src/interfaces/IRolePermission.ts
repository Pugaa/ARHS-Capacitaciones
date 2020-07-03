import { Model, BuildOptions } from 'sequelize/types';
import { ILoger } from '../types/apiRest';

// Role

export interface IRole {
  id?: number;
  name: string;
}

export interface IRoleModel extends Model<IRole & ILoger>, IRole, ILoger {}

export type RoleStatic = typeof Model & {
  new (values?: any, options?: BuildOptions): IRoleModel;
};

// Permission

export interface IPermission {
  id?: number;
  name: string;
}

export interface IPermissionModel extends Model<IPermission & ILoger>, IPermission, ILoger {}

export type PermissionStatic = typeof Model & {
  new (values?: any, options?: BuildOptions): IPermissionModel;
};

// Role_Permission

export interface IRolePermission {
  role_id: number;
  permission_id: number;
}

export interface IRolePermissionModel extends Model<IRolePermission & ILoger>, IRolePermission, ILoger {}

export type RolePermissionStatic = typeof Model & {
  new (values?: any, options?: BuildOptions): IRolePermissionModel;
};
