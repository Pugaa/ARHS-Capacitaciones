import Container, { Service, Inject } from 'typedi';
import { Logger } from 'winston';
import { IPaginationOrder } from '../types/apiRest';
import UtilsService from './utils';
import {
  CourseStatic,
  ICourseDTO,
  LearningGoalStatic,
  RequiredSkillStatic,
  CourseCategoryStatic,
} from '../interfaces/ICourse';

@Service()
export default class CourseService {
  constructor(
    @Inject('courseModel') private courseModel: CourseStatic,
    @Inject('learningGoalModel') private learningGoalModel: LearningGoalStatic,
    @Inject('requiredSkillModel') private requiredSkillModel: RequiredSkillStatic,
    @Inject('courseCategoryModel') private courseCategoryModel: CourseCategoryStatic,
    @Inject('logger') private logger: Logger,
    private utilsServiceInstance = Container.get(UtilsService),
  ) {}
  /**
   * GET COURSES
   */
  public async getCourses(): Promise<any> {
    try {
      const coursesRecord = await this.courseModel.findAll({
        attributes: {
          exclude: ['createdAt', 'updatedAt', 'deletedAt', 'instructorId', 'instructor_id'],
        },
        include: [
          {
            association: 'instructor',
            attributes: ['id'],
            include: [
              {
                association: 'user',
                attributes: ['id', 'first_name', 'last_name'],
              },
            ],
          },
        ],
      });
      return { data: coursesRecord };
    } catch (error) {
      this.logger.error(`🔴 getCourses error: %o`, error);
      throw error;
    }
  }
  /**
   * GET COURSE
   */
  public async getCourse(courseId: number): Promise<any> {
    try {
      const coursesRecord = await this.courseModel.findOne({
        where: { id: courseId },
        attributes: {
          exclude: ['createdAt', 'updatedAt', 'deletedAt', 'instructorId'],
        },
        include: [
          {
            association: 'instructor',
            attributes: ['id'],
            include: [
              {
                association: 'user',
                attributes: ['id', 'first_name', 'last_name'],
              },
            ],
          },
          {
            association: 'learning_goals',
            attributes: ['id', 'goal'],
          },
          {
            association: 'required_skills',
            attributes: ['id', 'requirement'],
          },
          {
            association: 'categories',
            attributes: ['id', 'category'],
            through: {
              attributes: [],
            },
          },
        ],
      });
      return { data: coursesRecord };
    } catch (error) {
      this.logger.error(`🔴 getCourse error: %o`, error);
      throw error;
    }
  }
  /**
   * CREATE COURSE
   */
  public async createCourse(courseDTO: ICourseDTO): Promise<any> {
    try {
      const { id } = await this.courseModel.create({ ...courseDTO });
      return { newCourseId: id, message: 'course created successfully' };
    } catch (error) {
      this.logger.error(`🔴 createCourse error: %o`, error);
      throw error;
    }
  }
  /**
   * CREATE LEARNING GOALS
   */
  public async createLearningGoals(courseId: number, goals: Array<string>): Promise<any> {
    try {
      for (const goal of goals) {
        await this.learningGoalModel.create({ course_id: courseId, goal: goal });
      }
      return { message: 'learning goals created successfully' };
    } catch (error) {
      this.logger.error(`🔴 createLearningGoals error: %o`, error);
      throw error;
    }
  }
  /**
   * CREATE REQUIRED SKILLS
   */
  public async createRequiredSkills(courseId: number, skills: Array<string>): Promise<any> {
    try {
      for (const skill of skills) {
        await this.requiredSkillModel.create({ course_id: courseId, requirement: skill });
      }
      return { message: 'required skills created successfully' };
    } catch (error) {
      this.logger.error(`🔴 createRequiredSkills error: %o`, error);
      throw error;
    }
  }
  /**
   * RELATE CATEGORIES WITH COURSE
   */
  public async relateCourseCategories(courseId: number, categoryIds: Array<number>): Promise<any> {
    try {
      for (const id of categoryIds) {
        await this.courseCategoryModel.create({ course_id: courseId, category_id: id });
      }
      return { message: 'categories related successfully' };
    } catch (error) {
      this.logger.error(`🔴 relateCourseCategories error: %o`, error);
      throw error;
    }
  }
}
