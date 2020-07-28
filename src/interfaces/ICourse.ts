import { Model, BuildOptions } from 'sequelize';
import { ILoger } from '../types/apiRest';

// course
export interface ICourse {
  id?: number;
  title: string;
  description: string;
  thumbnail: string;
  cost?: number;
  is_public: boolean;
  validated: boolean;
  type: number;
  reward_points: number;
}
export interface ICourseDTO {
  // id?: number;
  title: string;
  description: string;
  thumbnail?: string;
  is_public?: boolean;
  validated?: boolean;
  cost?: number;
  type: number;
  reward_points: number;
}
export interface ICourseModel extends Model<ICourse & ILoger>, ICourse, ILoger {}
export type CourseStatic = typeof Model & {
  new (values?: any, options?: BuildOptions): ICourseModel;
};

// learning_goal
export interface ILearningGoal {
  id?: number;
  course_id: number;
  goal: string;
}
export interface ILearningGoalDTO {
  // id?: number;
  // course_id?: number;
  goal: string;
}
export interface ILearningGoalModel extends Model<ILearningGoal>, ILearningGoal {}
export type LearningGoalStatic = typeof Model & {
  new (values?: any, options?: BuildOptions): ILearningGoalModel;
};

// required_skill
export interface IRequiredSkill {
  id?: number;
  course_id: number;
  goal: string;
}
export interface IRequiredSkillDTO {
  // id?: number;
  // course_id: number;
  requirement: string;
}
export interface IRequiredSkillModel extends Model<IRequiredSkill>, IRequiredSkill {}
export type RequiredSkillStatic = typeof Model & {
  new (values?: any, options?: BuildOptions): IRequiredSkillModel;
};

// category
export interface ICategory {
  id?: number;
  category: string;
}
export interface ICategoryDTO {
  id?: number;
  category: string;
}
export interface ICategoryModel extends Model<ICategory & ILoger>, ICategory, ILoger {}
export type CategoryStatic = typeof Model & {
  new (values?: any, options?: BuildOptions): ICategoryModel;
};

// course_category
export interface ICourseCategory {
  id?: number;
  course_id: number;
  category_id: number;
}
export interface ICourseCategoryDTO {
  id?: number;
  course_id: number;
  category_id: number;
}
export interface ICourseCategoryModel extends Model<ICourseCategory>, ICourseCategory {}
export type CourseCategoryStatic = typeof Model & {
  new (values?: any, options?: BuildOptions): ICourseCategoryModel;
};

// export interface ICreateCourse {
//   instructor_id: number;
//   course: ICourseDTO;
//   learning_goals?: Array<ILearningGoalDTO>;
//   required_skills?: Array<IRequiredSkillDTO>;
//   categories?: Array<number>;
// }
