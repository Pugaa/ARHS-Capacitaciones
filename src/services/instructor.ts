import { UserStatic, InstructorStatic, SkillStatic, IInstructorDTO, ISkillDTO } from '../interfaces/IUser';
import Container, { Service, Inject } from 'typedi';
import { Logger } from 'winston';
import { IPaginationOrder } from '../types/apiRest';
import { Op } from 'sequelize';
import UtilsService from './utils';

@Service()
export default class InstructorService {
  constructor(
    @Inject('userModel') private userModel: UserStatic,
    @Inject('instructorModel') private instructorModel: InstructorStatic,
    @Inject('skillModel') private skillModel: SkillStatic,
    @Inject('logger') private logger: Logger,
    private utilsServiceInstance = Container.get(UtilsService),
  ) {}
  /**
   * GET INSTRUCTORS
   */
  public async getInstructors(): Promise<any> {
    try {
      const instructorsRecord = await this.instructorModel.findAll({
        attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt', 'userId'] },
        include: [
          {
            association: 'user',
            attributes: ['first_name', 'last_name', 'job_title', 'email'],
          },
          {
            association: 'skills',
            attributes: { exclude: ['InstructorId', 'instructor_id'] },
          },
        ],
      });
      return { data: instructorsRecord };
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

      await this.instructorModel.create({ ...instructorDTO });

      return { message: 'instructor created successfully' };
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
}
