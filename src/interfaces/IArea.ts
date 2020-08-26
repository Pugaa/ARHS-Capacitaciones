import { Model, BuildOptions } from 'sequelize/types';
import { ILoger } from '../types/apiRest';
export interface IArea {
  id?: number;
  title: string;
  description?: string;
  color?: string;
  uid: string;
}
export interface IAreaDTO {
  title?: string;
  description?: string;
  color?: string;
}

export interface IAreaModel extends Model<IArea & ILoger>, IArea, ILoger {}
export type AreaStatic = typeof Model & {
  new (values?: any, options?: BuildOptions): IAreaModel;
};
