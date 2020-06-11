// import { IUser, ILoger } from '../../interfaces/IUser';
// import { Model } from 'sequelize/types';
// export interface IUserModel extends Model<IUser & ILoger>, IUser, ILoger {}

export interface ILoger {
  created_at: Date;
  created_by: number;
  updated_at: Date;
  updated_by: number;
  deleted_at: Date;
  deleted_by: number;
}
