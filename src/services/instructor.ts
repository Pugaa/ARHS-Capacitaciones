import { UserStatic, InstructorStatic, SkillStatic } from '../interfaces/IUser';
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
      const instructorsRecord = await this.instructorModel.findAll();
      return { data: instructorsRecord };
    } catch (error) {
      this.logger.error(`🔴 getInstructors error: %o`, error);
      throw error;
    }
  }
}
