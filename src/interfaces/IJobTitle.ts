import { Model, BuildOptions } from 'sequelize/types';
import { ILoger } from '../types/apiRest';

/**
 * JobTitle
 */
export interface IJobTitle {
  id?: number;
  title: string;
  description?: number;
}
export interface IJobTitleDTO {
  title?: string;
  description?: number;
}
export interface IJobTitleModel extends Model<IJobTitle & ILoger>, IJobTitle, ILoger {}
export type JobTitleStatic = typeof Model & {
  new (values?: any, options?: BuildOptions): IJobTitleModel;
};
/**
 * JobCompetence
 */
export interface IJobCompetence {
  id?: number;
  title: string;
  description?: number;
  type?: string;
}
export interface IJobCompetenceDTO {
  title?: string;
  description?: number;
  type?: string;
}
export interface IJobCompetenceModel extends Model<IJobCompetence & ILoger>, IJobCompetence, ILoger {}
export type JobCompetenceStatic = typeof Model & {
  new (values?: any, options?: BuildOptions): IJobCompetenceModel;
};
/**
 * JobTitleJobCompetence
 */
export interface IJobTitleJobCompetence {
  job_title_id: number;
  job_competence_id: number;
}
export interface IJobTitleJobCompetenceDTO {
  job_title_id: number;
  job_competence_id: number;
}
export interface IJobTitleJobCompetenceModel extends Model<IJobTitleJobCompetence>, IJobTitleJobCompetence {}
export type JobTitleJobCompetenceStatic = typeof Model & {
  new (values?: any, options?: BuildOptions): IJobTitleJobCompetenceModel;
};
