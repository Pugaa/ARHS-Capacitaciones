import Container, { Service, Inject } from 'typedi';
import { Logger } from 'winston';
import { IPaginationOrder, ISearchParams } from '../types/apiRest';
import { Op } from 'sequelize';
import UtilsService from './utils';
import { UserStatic } from '../interfaces/IUser';
import {
  JobTitleStatic,
  JobCompetenceStatic,
  JobTitleJobCompetenceStatic,
  IJobTitleDTO,
  IJobCompetenceDTO,
} from '../interfaces/IJobTitle';

@Service()
export default class InstructorService {
  constructor(
    @Inject('userModel') private userModel: UserStatic,
    @Inject('jobTitleModel') private jobTitleModel: JobTitleStatic,
    @Inject('jobCompetenceModel') private jobCompetenceModel: JobCompetenceStatic,
    @Inject('jobTitleJobCompetenceModel') private jobTitleJobCompetenceModel: JobTitleJobCompetenceStatic,
    @Inject('logger') private logger: Logger,
    private utilsServiceInstance = Container.get(UtilsService),
  ) {}
  /**
   * Create Job title
   */
  public async createJobTitle(jobTitleDTO: IJobTitleDTO): Promise<any> {
    try {
      const { dataValues: newJobTitleRecord } = await this.jobTitleModel.create({ ...jobTitleDTO });
      return { ...newJobTitleRecord };
    } catch (error) {
      this.logger.error(`🔴 createJobTitle error: %o`, error);
      throw error;
    }
  }
  /**
   * Associate competencies to Job title
   */
  public async associateCompetenciesToJobTitle(jobTitleID: number, jobCompetenceIDs: Array<number>): Promise<any> {
    try {
      for (const jobCompetenceID of jobCompetenceIDs) {
        const isCompetenceAlreadyAttached = await this.jobTitleJobCompetenceModel.count({
          where: { [Op.and]: [{ job_title_id: jobTitleID }, { job_competence_id: jobCompetenceID }] },
        });

        if (!isCompetenceAlreadyAttached) {
          await this.jobTitleJobCompetenceModel.create({
            job_title_id: jobTitleID,
            job_competence_id: jobCompetenceID,
          });
        }
      }
      return 'job competencies assosiated';
    } catch (error) {
      this.logger.error(`🔴 associateCompetenciesToJobTitle error: %o`, error);
      throw error;
    }
  }
  /**
   * Associate competencies to Job title
   */
  public async unassociateCompetenceToJobTitle(jobTitleID: number, jobCompetenceID: number): Promise<any> {
    try {
      await this.jobTitleJobCompetenceModel.destroy({
        where: {
          [Op.and]: [{ job_title_id: jobTitleID }, { job_competence_id: jobCompetenceID }],
        },
      });

      return 'job competence assosiated deleted';
    } catch (error) {
      this.logger.error(`🔴 unassociateCompetenceToJobTitle error: %o`, error);
      throw error;
    }
  }
  /**
   * Update Job title
   */
  public async updateJobTitle(jobTitleID: number, jobTitleDTO: IJobTitleDTO): Promise<any> {
    try {
      const [updateResult] = await this.jobTitleModel.update({ ...jobTitleDTO }, { where: { id: jobTitleID } });
      if (!updateResult) {
        throw new Error('job title cannot be updated');
      }
      return 'job title updated';
    } catch (error) {
      this.logger.error(`🔴 updateJobTitle error: %o`, error);
      throw error;
    }
  }
  /**
   * Delete Job title
   */
  public async deleteJobTitle(jobTitleID: number): Promise<any> {
    try {
      const deleteResponse = await this.jobTitleModel.destroy({ where: { id: jobTitleID } });
      if (!deleteResponse) {
        throw new Error('job title cannot be deleted');
      }
      return 'job title deleted';
    } catch (error) {
      this.logger.error(`🔴 deleteJobTitle error: %o`, error);
      throw error;
    }
  }
  /**
   * Get Job titles
   */
  public async getJobTitles(): Promise<any> {
    try {
      const jobTitlesRecord = await this.jobTitleModel.findAll({
        attributes: ['id', 'title', 'description'],
        order: [['title', 'ASC']],
        // include: [
        //   {
        //     association: 'competencies',
        //     attributes: ['id', 'title', 'description'],
        //     through: {
        //       attributes: [],
        //     },
        //   },
        // ],
      });
      return [...jobTitlesRecord];
    } catch (error) {
      this.logger.error(`🔴 getJobTitles error: %o`, error);
      throw error;
    }
  }
  /**
   * Search Job titles
   */
  public async searchJobTitles(payload: ISearchParams): Promise<any> {
    try {
      const jobTitlesRecord = await this.jobTitleModel.findAll({
        attributes: ['id', 'title', 'description'],
        where: {
          [Op.and]: [
            {
              [Op.or]: payload.search_by.map((el: any) => {
                return {
                  [el]: {
                    [Op.like]: `%${payload.q}%`,
                  },
                };
              }),
            },
          ],
        },
        limit: payload.search_limit,
      });
      return [...jobTitlesRecord];
    } catch (error) {
      this.logger.error(`🔴 searchJobTitles error: %o`, error);
      throw error;
    }
  }
  /**
   * Get Job title
   */
  public async getJobTitle(jobTitleID: number): Promise<any> {
    try {
      const jobTitleRecord = await this.jobTitleModel.findOne({
        attributes: ['id', 'title', 'description'],
        include: [
          {
            association: 'competencies',
            attributes: ['id', 'title', 'description'],
            through: {
              attributes: [],
            },
          },
        ],
        where: { id: jobTitleID },
      });
      if (!jobTitleRecord) {
        throw new Error('job title not found');
      }
      return jobTitleRecord;
    } catch (error) {
      this.logger.error(`🔴 getJobTitle error: %o`, error);
      throw error;
    }
  }

  /**
   * Create Job competence
   */
  public async createJobCompetence(jobCompetenceDTO: IJobCompetenceDTO): Promise<any> {
    try {
      const { dataValues: newJobCompetenceRecord } = await this.jobCompetenceModel.create({ ...jobCompetenceDTO });
      return { ...newJobCompetenceRecord };
    } catch (error) {
      this.logger.error(`🔴 createJobCompetence error: %o`, error);
      throw error;
    }
  }
  /**
   * Update Job Competence
   */
  public async updateJobCompetence(jobCompetenceID: number, jobCompetenceDTO: IJobCompetenceDTO): Promise<any> {
    try {
      const [updateResponse] = await this.jobCompetenceModel.update(
        { ...jobCompetenceDTO },
        { where: { id: jobCompetenceID } },
      );
      if (!updateResponse) {
        throw new Error('job competence cannot be updated');
      }
      return 'competence updated';
    } catch (error) {
      this.logger.error(`🔴 updateJobCompetence error: %o`, error);
      throw error;
    }
  }
  /**
   * Delete Job Competence
   */
  public async deleteJobCompetence(jobCompetenceID: number): Promise<any> {
    try {
      const deleteResponse = await this.jobCompetenceModel.destroy({ where: { id: jobCompetenceID } });
      if (!deleteResponse) {
        throw new Error('job competence cannot be deleted');
      }
      return 'job competence deleted';
    } catch (error) {
      this.logger.error(`🔴 deleteJobCompetence error: %o`, error);
      throw error;
    }
  }
  /**
   * Search Job Competences
   */
  public async searchJobCompetences(payload: ISearchParams): Promise<any> {
    try {
      const jobCompetencesRecord = await this.jobCompetenceModel.findAll({
        attributes: ['id', 'title', 'description', 'type'],
        where: {
          [Op.and]: [
            {
              [Op.or]: payload.search_by.map((el: any) => {
                return {
                  [el]: {
                    [Op.like]: `%${payload.q}%`,
                  },
                };
              }),
            },
          ],
        },
        limit: payload.search_limit,
      });
      return [...jobCompetencesRecord];
    } catch (error) {
      this.logger.error(`🔴 searchJobCompetences error: %o`, error);
      throw error;
    }
  }
  /**
   * Get Job Competences
   */
  public async getJobCompetences(options: { filter_by?: string }): Promise<any> {
    try {
      const searchOptions: any = {
        attributes: ['id', 'title', 'description', 'type'],
        order: [['title', 'ASC']],
      };

      if (options.filter_by) searchOptions.where = { type: options.filter_by };

      const jobCompetencesRecord = await this.jobCompetenceModel.findAll(searchOptions);
      return [...jobCompetencesRecord];
    } catch (error) {
      this.logger.error(`🔴 getJobCompetences error: %o`, error);
      throw error;
    }
  }
  /**
   * Get Job Competence
   */
  public async getJobCompetence(jobCompetenceID: number): Promise<any> {
    try {
      const jobCompetenceRecord = await this.jobCompetenceModel.findOne({
        where: { id: jobCompetenceID },
      });
      if (!jobCompetenceRecord) {
        throw new Error('job competence not found');
      }
      return jobCompetenceRecord;
    } catch (error) {
      this.logger.error(`🔴 getJobCompetence error: %o`, error);
      throw error;
    }
  }
  /**
   * Associate titles to Job competencies
   */
  public async associateTitlesToJobCompetence(jobCompetenceID: number, jobTitlesIDs: Array<number>): Promise<any> {
    try {
      for (const jobTitlesID of jobTitlesIDs) {
        await this.jobTitleJobCompetenceModel.create({
          job_title_id: jobTitlesID,
          job_competence_id: jobCompetenceID,
        });
      }
      return 'job titles assosiated';
    } catch (error) {
      this.logger.error(`🔴 associateTitlesToJobCompetence error: %o`, error);
      throw error;
    }
  }
}
