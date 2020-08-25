import {
  UserStatic,
  InstructorStatic,
  SkillStatic,
  IInstructorDTO,
  ISkillDTO,
  InstructorRequestStatic,
  IInstructorRequestDTO,
} from '../interfaces/IUser';
import Container, { Service, Inject } from 'typedi';
import { Logger } from 'winston';
import { IPaginationOrder } from '../types/apiRest';
import { Op } from 'sequelize';
import UtilsService from './utils';
import { RoleStatic } from '../interfaces/IRolePermission';

@Service()
export default class InstructorService {
  constructor(
    @Inject('userModel') private userModel: UserStatic,
    @Inject('roleModel') private roleModel: RoleStatic,
    @Inject('instructorModel') private instructorModel: InstructorStatic,
    @Inject('skillModel') private skillModel: SkillStatic,
    @Inject('instructorRequestModel') private instructorRequestModel: InstructorRequestStatic,
    @Inject('logger') private logger: Logger,
    private utilsServiceInstance = Container.get(UtilsService),
  ) {}
  /**
   * GET INSTRUCTORS
   */
  public async getInstructors(options: IPaginationOrder): Promise<any> {
    try {
      const petitionPayload: any = {
        attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt', 'userId'] },
        include: [
          {
            association: 'user',
            attributes: ['first_name', 'last_name', 'email'],
            include: [
              {
                association: 'job_title',
                attributes: ['title'],
              },
            ],
          },
          {
            association: 'skills',
            attributes: { exclude: ['InstructorId', 'instructor_id'] },
          },
        ],
      };
      /**
       * Adding order params
       */
      if (options.order && options.order_by) {
        petitionPayload.order = [['user', options.order_by, options.order.toUpperCase()]];
      }
      /**
       * Adding pagination params
       */
      if (options.page && options.limit) {
        const paginatedResults = await this.utilsServiceInstance.paginatedResults({
          model: this.instructorModel,
          page: options.page,
          limit: options.limit,
          findAttributes: petitionPayload,
        });
        return paginatedResults;
      }

      const instructorRecord = await this.instructorModel.findAll(petitionPayload);

      return { data: instructorRecord };
    } catch (error) {
      this.logger.error(`🔴 getInstructors error: %o`, error);
      throw error;
    }
  }
  /**
   * GET INSTRUCTOR
   */
  public async getInstructor(instructorId: number): Promise<any> {
    try {
      const instructorRecord = await this.instructorModel.findOne({
        attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt', 'userId'] },
        include: [
          {
            association: 'user',
            attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt', 'RoleId', 'FolderId'] },
            include: [
              {
                association: 'job_title',
                attributes: ['title'],
              },
            ],
          },
          {
            association: 'skills',
            attributes: { exclude: ['InstructorId'] },
          },
        ],
        where: { id: instructorId },
      });
      return { data: instructorRecord };
    } catch (error) {
      this.logger.error(`🔴 getInstructor error: %o`, error);
      throw error;
    }
  }
  /**
   * SEARCH INSTRUCTOR
   */
  public async searchInstructor(query: string, searchLimit: number, searchBy: Array<string>): Promise<any> {
    try {
      console.log('🦄', searchBy);

      const record = await this.instructorModel.findAll({
        attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] },
        include: [
          {
            association: 'user',
            // attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt', 'RoleId', 'FolderId'] },
            attributes: ['id', 'first_name', 'last_name', 'email'],
            where: {
              [Op.and]: [
                {
                  [Op.or]: searchBy.map((el: any) => {
                    return {
                      [`${el}`]: {
                        [Op.like]: `%${query}%`,
                      },
                    };
                  }),
                },
              ],
            },
          },
          {
            association: 'skills',
            attributes: { exclude: ['InstructorId'] },
          },
        ],
        limit: searchLimit,
      });
      return { data: record };
    } catch (error) {
      this.logger.error(`🔴 searchInstructor error: %o`, error);
      throw error;
    }
  }
  /**
   * CREATE INSTRUCTOR
   */
  public async createInstructor(instructorDTO: IInstructorDTO): Promise<any> {
    try {
      /**
       * Check if the user exist
       */
      const userExist = await this.userModel.findByPk(instructorDTO.user_id, { attributes: ['id'] });
      if (!userExist) {
        throw new Error(`user with id "${instructorDTO.user_id}" doesn't exist`);
      }
      /**
       * Check if user is already instructor
       */
      const instructorExist = await this.instructorModel.findOne({ where: { user_id: instructorDTO.user_id } });
      if (instructorExist) {
        throw new Error(`user with id "${instructorDTO.user_id}" is already instructor`);
      }
      /**
       * Check if user has been deleted, so will be restored
       */
      const instructorDeleted = await this.instructorModel.findOne({
        attributes: ['id', 'user_id', 'description'],
        where: { user_id: instructorDTO.user_id },
        paranoid: false,
      });
      if (instructorDeleted) {
        await this.instructorModel.restore({ where: { id: instructorDeleted.id } });
        /**
         * Updating the info
         */
        await this.editInstructor(instructorDeleted.id, instructorDTO);
        return { instructor_id: instructorDeleted.id, message: 'instructor restored successfully' };
      }

      await this.instructorModel.create({ ...instructorDTO });

      /**
       * Getting instructor created
       */
      const instructorCreatedRecord = await this.instructorModel.findOne({
        attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt', 'userId'] },
        where: { user_id: instructorDTO.user_id },
      });

      return { instructor: instructorCreatedRecord, message: 'instructor created successfully' };
    } catch (error) {
      this.logger.error(`🔴 createInstructor error: %o`, error);
      throw error;
    }
  }
  /**
   * EDIT INSTRUCTOR
   */
  public async editInstructor(instructorId: number, instructorDTO: IInstructorDTO): Promise<any> {
    try {
      await this.instructorModel.update({ ...instructorDTO }, { where: { id: instructorId } });
      return { message: 'instructor updated successfully' };
    } catch (error) {
      this.logger.error(`🔴 editInstructor error: %o`, error);
      throw error;
    }
  }
  /**
   * DELETE INSTRUCTOR
   */
  public async deleteInstructor(instructorId: number): Promise<any> {
    try {
      await this.instructorModel.destroy({ where: { id: instructorId } });
      return { message: 'instructor deleted successfully' };
    } catch (error) {
      this.logger.error(`🔴 deleteInstructor error: %o`, error);
      throw error;
    }
  }
  /**
   * CREATE SKILLS
   */
  public async createSkills(instructorId: number, skills: Array<string>): Promise<any> {
    try {
      for (const skill of skills) {
        await this.skillModel.create({ instructor_id: instructorId, title: skill });
      }
      return { message: 'skills created successfully' };
    } catch (error) {
      this.logger.error(`🔴 createSkill error: %o`, error);
      throw error;
    }
  }
  /**
   * EDIT SKILL
   */
  public async editSkill(skillId: number, skillDTO: ISkillDTO): Promise<any> {
    try {
      await this.skillModel.update({ ...skillDTO }, { where: { id: skillId } });
      return { message: 'skill updated successfully' };
    } catch (error) {
      this.logger.error(`🔴 editSkill error: %o`, error);
      throw error;
    }
  }
  /**
   * DELETE SKILL
   */
  public async deleteSkill(skillId: number): Promise<any> {
    try {
      await this.skillModel.destroy({ where: { id: skillId } });
      return { message: 'skill deleted successfully' };
    } catch (error) {
      this.logger.error(`🔴 deleteSkill error: %o`, error);
      throw error;
    }
  }
  /**
   * DELETE SKILLS
   */
  public async deleteSkills(skillIds: Array<number>): Promise<any> {
    try {
      for (const skillId of skillIds) {
        await this.skillModel.destroy({ where: { id: skillId } });
      }
      return { message: 'skills deleted successfully' };
    } catch (error) {
      this.logger.error(`🔴 deleteSkills error: %o`, error);
      throw error;
    }
  }
  /**
   * SEND INSTRUCTOR REQUEST
   */
  public async sendInstructorRequest(instructorReqDTO: IInstructorRequestDTO): Promise<any> {
    try {
      /**
       * Check if user is student
       */
      const { name: userRole } = await this.roleModel.findOne({
        attributes: ['name'],
        include: [
          {
            association: 'user',
            where: { id: instructorReqDTO.user_id },
            attributes: [],
          },
        ],
      });
      if (userRole !== 'STUDENT') {
        throw new Error('you cannot send an instructor request');
      }

      await this.instructorRequestModel.create({ ...instructorReqDTO });
      return { message: 'request sent' };
    } catch (error) {
      this.logger.error(`🔴 sendInstructorRequest error: %o`, error);
      throw error;
    }
  }
  /**
   * GET INSTRUCTOR REQUESTS
   */
  public async getInstructorRequests(options: { order?: string; order_by?: string }): Promise<any> {
    try {
      let petitionPayload: any = {
        attributes: ['id', 'user_id', 'message', 'was_seen', 'created_at'],
        include: [
          {
            association: 'user',
            attributes: ['id', 'first_name', 'last_name', 'email', 'phone', 'department'],
            include: [
              {
                association: 'job_title',
                attributes: ['title'],
              },
            ],
          },
        ],
      };
      if (options?.order && options?.order_by) {
        petitionPayload = {
          ...petitionPayload,
          order: [[options.order_by, options.order.toUpperCase()]],
        };
      }

      const requestsRecord = await this.instructorRequestModel.findAll(petitionPayload);
      return { data: requestsRecord };
    } catch (error) {
      this.logger.error(`🔴 sendInstructorRequest error: %o`, error);
      throw error;
    }
  }
  /**
   * GET INSTRUCTOR REQUEST
   */
  public async getInstructorRequest(requestId: number): Promise<any> {
    try {
      const requestsRecord = await this.instructorRequestModel.findByPk(requestId, {
        attributes: ['id', 'user_id', 'message', 'was_seen', 'created_at'],
        include: [
          {
            association: 'user',
            attributes: ['id', 'first_name', 'last_name', 'email', 'phone', 'department'],
            include: [
              {
                association: 'job_title',
                attributes: ['title'],
              },
            ],
          },
        ],
      });
      return { data: requestsRecord };
    } catch (error) {
      this.logger.error(`🔴 getInstructorRequest error: %o`, error);
      throw error;
    }
  }
  /**
   * CHECK INSTRUCTOR REQUEST AS SEEN
   */
  public async checkInstructorRequestAsSeen(requestId: number): Promise<any> {
    try {
      await this.instructorRequestModel.update({ was_seen: true }, { where: { id: requestId } });
      return { message: 'request toggled' };
    } catch (error) {
      this.logger.error(`🔴 checkInstructorRequestAsSeen error: %o`, error);
      throw error;
    }
  }
  /**
   * RESPONSE INSTRUCTOR REQUEST
   */
  public async respondeInstructorRequest(requestId: number, isAllowed: boolean, message: string): Promise<any> {
    try {
      /**
       * If true: the user was allowed as instructor, otherwise it was rejected
       */
      if (isAllowed) {
        /**
         * @TODO SEND User notification that was allowed as instructor
         */
      } else {
        /**
         * @TODO SEND User notification that was not allowed as instructor
         */
      }
      await this.instructorRequestModel.destroy({ where: { id: requestId } });
      return { message: 'response sent' };
    } catch (error) {
      this.logger.error(`🔴 checkInstructorRequestAsSeen error: %o`, error);
      throw error;
    }
  }
}
