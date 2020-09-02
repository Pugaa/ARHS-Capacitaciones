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
  CategoryStatic,
  ICategoryDTO,
  ILearningGoal,
} from '../interfaces/ICourse';
import { Op } from 'sequelize';

interface ICourseFilter {
  filter?: string;
  category_id?: number;
  instructor_id?: number;
  published?: number;
  date_in?: Date;
  date_out?: Date;
}

@Service()
export default class CourseService {
  constructor(
    @Inject('courseModel') private courseModel: CourseStatic,
    @Inject('learningGoalModel') private learningGoalModel: LearningGoalStatic,
    @Inject('requiredSkillModel') private requiredSkillModel: RequiredSkillStatic,
    @Inject('categoryModel') private categoryModel: CategoryStatic,
    @Inject('courseCategoryModel') private courseCategoryModel: CourseCategoryStatic,
    @Inject('logger') private logger: Logger,
    private utilsServiceInstance = Container.get(UtilsService),
  ) {}
  /**
   * GET COURSES
   */
  public async getCourses(options: IPaginationOrder & ICourseFilter): Promise<any> {
    try {
      let petitionPayload: any = {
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
      };

      /**
       * Adding filter
       */
      switch (options.filter) {
        case 'category': {
          if (options.category_id) {
            petitionPayload.include.push({
              association: 'categories',
              attributes: [],
              where: { id: [options.category_id] },
            });
          }
          break;
        }
        case 'instructor': {
          if (options.instructor_id) {
            petitionPayload.include[0] = {
              ...petitionPayload.include[0],
              where: { id: [options.instructor_id] },
            };
          }
          break;
        }
        case 'status': {
          // if (options.published) {
          petitionPayload = {
            ...petitionPayload,
            where: { is_public: [options.published] },
          };
          // }
          break;
        }
        case 'date-range': {
          if (options.date_in && options.date_out) {
            petitionPayload = {
              ...petitionPayload,
              where: {
                createdAt: {
                  [Op.between]: [options.date_in, options.date_out],
                },
              },
            };
          }
          break;
        }
      }

      /**
       * Adding order params
       */
      if (options.order && options.order_by) {
        petitionPayload.order = [[options.order_by, options.order.toUpperCase()]];
      }
      /**
       * Adding pagination params
       */
      if (options.page && options.limit) {
        const paginatedResults = await this.utilsServiceInstance.paginatedResults({
          model: this.courseModel,
          page: options.page,
          limit: options.limit,
          findAttributes: petitionPayload,
        });
        return paginatedResults;
      }

      const courseRecord = await this.courseModel.findAll(petitionPayload);

      return { data: courseRecord };
    } catch (error) {
      this.logger.error(`🔴 getCourses error: %o`, error);
      throw error;
    }
  }
  /**
   * DELTE COURSE
   */
  public async deleteCourse(courseId: number): Promise<any> {
    try {
      const deletedSuccess = await this.courseModel.destroy({ where: { id: courseId } });

      if (!deletedSuccess) {
        throw new Error('course could not be deleted');
      }
      return { message: 'course deleted successfully' };
    } catch (error) {
      this.logger.error(`🔴 deleteCourse error: %o`, error);
      throw error;
    }
  }
  /**
   * RESTORE COURSE ARCHIVED
   */
  public async restoreArchivedCourse(courseId: number): Promise<any> {
    try {
      const restoreSuccess = await this.courseModel.restore({ where: { id: courseId } });

      if (!restoreSuccess) {
        throw new Error('course could not be restored or it does not exist');
      }
      return { message: 'course restored successfully' };
    } catch (error) {
      this.logger.error(`🔴 restoreArchivedCourse error: %o`, error);
      throw error;
    }
  }
  /**
   * GET COURSES ARCHIVED
   */
  public async getCoursesArchived(options: IPaginationOrder): Promise<any> {
    try {
      const petitionPayload: any = {
        attributes: ['id', 'title', 'thumbnail', 'deleted_at'],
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
        where: {
          deleted_at: {
            [Op.not]: null,
          },
        },
        paranoid: false,
      };

      /**
       * Adding order params
       */
      if (options.order && options.order_by) {
        petitionPayload.order = [[options.order_by, options.order.toUpperCase()]];
      }
      /**
       * Adding pagination params
       */
      if (options.page && options.limit) {
        const paginatedResults = await this.utilsServiceInstance.paginatedResults({
          model: this.courseModel,
          page: options.page,
          limit: options.limit,
          findAttributes: petitionPayload,
        });
        return paginatedResults;
      }

      const courseRecord = await this.courseModel.findAll(petitionPayload);

      return { data: courseRecord };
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
            attributes: ['id', 'description'],
            include: [
              {
                association: 'user',
                attributes: ['id', 'first_name', 'last_name', 'photo', 'job_title'],
                include: [
                  {
                    association: 'job_title',
                    attributes: ['title'],
                  },
                ],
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
   * UPDATE COURSE
   */
  public async updateCourse(courseId: number, courseDTO: ICourseDTO): Promise<any> {
    try {
      await this.courseModel.update({ ...courseDTO }, { where: { id: courseId } });

      return { message: 'course updated successfully' };
    } catch (error) {
      this.logger.error(`🔴 updateCourse error: %o`, error);
      throw error;
    }
  }
  /**
   * SEARCH COURSE
   */
  public async searchCourse(query: string, searchLimit: number, searchBy: Array<string>): Promise<any> {
    try {
      const searchResultsRecord = await this.courseModel.findAll({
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
      });
      return { data: searchResultsRecord };
    } catch (error) {
      this.logger.error(`🔴 searchCourse error: %o`, error);
      throw error;
    }
  }
  /**
   * CREATE COURSE LEARNING GOALS
   */
  public async createLearningGoals(courseId: number, goals: Array<{ goal: string }>): Promise<any> {
    try {
      for (const goal of goals) {
        await this.learningGoalModel.create({ course_id: courseId, goal: goal.goal });
      }
      return { message: 'learning goals created successfully' };
    } catch (error) {
      this.logger.error(`🔴 createLearningGoals error: %o`, error);
      throw error;
    }
  }
  /**
   * GET COURSE LEARNING GOALS
   */
  public async getLearningGoals(courseId: number): Promise<any> {
    try {
      const learningGoalsRecord = await this.learningGoalModel.findAll({
        attributes: ['id', 'goal'],
        where: { course_id: courseId },
      });
      return learningGoalsRecord;
    } catch (error) {
      this.logger.error(`🔴 getLearningGoals error: %o`, error);
      throw error;
    }
  }
  /**
   * CREATE COURSE LEARNING GOAL
   */
  public async createLearningGoal(courseId: number, goal: string): Promise<any> {
    try {
      await this.learningGoalModel.create({ course_id: courseId, goal });
      return { message: 'learning goal created successfully' };
    } catch (error) {
      this.logger.error(`🔴 createLearningGoal error: %o`, error);
      throw error;
    }
  }
  /**
   * DELETE COURSE LEARNING GOAL
   */
  public async deleteLearningGoal(courseId: number, goalId: number): Promise<any> {
    try {
      await this.learningGoalModel.destroy({ where: { [Op.and]: [{ id: goalId }, { course_id: courseId }] } });
      return { message: 'learning goal deleted successfully' };
    } catch (error) {
      this.logger.error(`🔴 deleteLearningGoal error: %o`, error);
      throw error;
    }
  }
  /**
   * CREATE REQUIRED SKILLS
   */
  public async createRequiredSkills(courseId: number, skills: Array<{ requirement: string }>): Promise<any> {
    try {
      for (const skill of skills) {
        await this.requiredSkillModel.create({ course_id: courseId, requirement: skill.requirement });
      }
      return { message: 'required skills created successfully' };
    } catch (error) {
      this.logger.error(`🔴 createRequiredSkills error: %o`, error);
      throw error;
    }
  }
  /**
   * GET REQUIRED SKILLS
   */
  public async getRequiredSkills(courseId: number): Promise<any> {
    try {
      const requiredSkillsRecord = await this.requiredSkillModel.findAll({
        attributes: ['id', 'requirement'],
        where: { course_id: courseId },
      });
      return requiredSkillsRecord;
    } catch (error) {
      this.logger.error(`🔴 getRequiredSkills error: %o`, error);
      throw error;
    }
  }
  /**
   * CREATE REQUIRED SKILLS
   */
  public async createRequiredSkill(courseId: number, skill: string): Promise<any> {
    try {
      await this.requiredSkillModel.create({ course_id: courseId, requirement: skill });

      return { message: 'required skill created successfully' };
    } catch (error) {
      this.logger.error(`🔴 createRequiredSkills error: %o`, error);
      throw error;
    }
  }
  /**
   * ASSIGN COURSE CATEGORY
   */
  public async assignCourseCategory(courseId: number, categoryId: number): Promise<any> {
    try {
      const alreadyExist: Array<any> = await this.courseCategoryModel.findAll({
        where: { [Op.and]: [{ course_id: courseId }, { category_id: categoryId }] },
      });

      if (alreadyExist.length === 0) {
        await this.courseCategoryModel.create({ course_id: courseId, category_id: categoryId });
        return { message: 'category assigned successfully' };
      }
      throw new Error('category already assigned');
    } catch (error) {
      this.logger.error(`🔴 assignCourseCategory error: %o`, error);
      throw error;
    }
  }
  /**
   * UNASSIGN COURSE CATEGORY
   */
  public async unassignCourseCategory(courseId: number, categoryId: number): Promise<any> {
    try {
      await this.courseCategoryModel.destroy({
        where: { [Op.and]: [{ course_id: courseId }, { category_id: categoryId }] },
      });
      return { message: 'category unassigned successfully' };
    } catch (error) {
      this.logger.error(`🔴 unassignCourseCategory error: %o`, error);
      throw error;
    }
  }
  /**
   * DELETE COURSE REQUIRED SKILL
   */
  public async deleteRequiredSkill(courseId: number, skillId: number): Promise<any> {
    try {
      await this.requiredSkillModel.destroy({ where: { [Op.and]: [{ id: skillId }, { course_id: courseId }] } });
      return { message: 'required skill deleted successfully' };
    } catch (error) {
      this.logger.error(`🔴 deleteRequiredSkill error: %o`, error);
      throw error;
    }
  }
  /**
   * CREATE CATEGORY
   */
  public async createCategory(categoryDTO: ICategoryDTO): Promise<any> {
    try {
      const newCategoryRecord = await this.categoryModel.create({ ...categoryDTO }, { isNewRecord: true });
      return { newCategory: newCategoryRecord, message: 'category created successfully' };
    } catch (error) {
      this.logger.error(`🔴 createCategory error: %o`, error);
      throw error;
    }
  }
  /**
   * UPDATE CATEGORY
   */
  public async updateCategory(categoryId: number, categoryDTO: ICategoryDTO): Promise<any> {
    try {
      const updatedCategoryRecord = await this.categoryModel.update({ ...categoryDTO }, { where: { id: categoryId } });
      return { updatedCategory: updatedCategoryRecord, message: 'category updated successfully' };
    } catch (error) {
      this.logger.error(`🔴 updateCategory error: %o`, error);
      throw error;
    }
  }
  /**
   * GET CATEGORIES
   */
  public async getCategories(): Promise<any> {
    try {
      const categoriesRecord = await this.categoryModel.findAll({
        attributes: ['id', 'category'],
        order: [['category', 'ASC']],
      });
      return { data: categoriesRecord };
    } catch (error) {
      this.logger.error(`🔴 getCategories error: %o`, error);
      throw error;
    }
  }
  /**
   * GET CATEGORY
   */
  public async getCategory(categoryId: number): Promise<any> {
    try {
      const categoryRecord = await this.categoryModel.findByPk(categoryId);
      return { data: categoryRecord };
    } catch (error) {
      this.logger.error(`🔴 getCategories error: %o`, error);
      throw error;
    }
  }
  /**
   * DELETE CATEGORY
   */
  public async deleteCategory(categoryId: number): Promise<any> {
    try {
      await this.categoryModel.destroy({ where: { id: categoryId } });
      return { message: 'category deleted successfully' };
    } catch (error) {
      this.logger.error(`🔴 deleteCategory error: %o`, error);
      throw error;
    }
  }
  /**
   * RELATE CATEGORIES WITH COURSE
   */
  public async relateCourseCategories(courseId: number, categoryIds: Array<{ id: number }>): Promise<any> {
    try {
      for (const category of categoryIds) {
        await this.courseCategoryModel.create({ course_id: courseId, category_id: category.id });
      }
      return { message: 'categories related successfully' };
    } catch (error) {
      this.logger.error(`🔴 relateCourseCategories error: %o`, error);
      throw error;
    }
  }
}
