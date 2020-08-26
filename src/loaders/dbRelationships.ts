import { Container } from 'typedi';
import LoggerInstance from './logger';
import { Sequelize } from 'sequelize/types';
import { UserStatic, InstructorStatic, SkillStatic, User, InstructorRequestStatic } from '../interfaces/IUser';
import { GroupStatic, UserGroupStatic } from '../interfaces/IGroup';
import { RoleStatic, PermissionStatic, RolePermissionStatic } from '../interfaces/IRolePermission';
import { FolderStatic } from '../interfaces/IFolder';
import {
  CourseStatic,
  LearningGoalStatic,
  RequiredSkillStatic,
  CategoryStatic,
  CourseCategoryStatic,
} from '../interfaces/ICourse';
import { JobCompetenceStatic, JobTitleStatic, JobTitleJobCompetenceStatic } from '../interfaces/IJobTitle';
import { AreaStatic } from '../interfaces/IArea';

export default async () => {
  try {
    const UserModel: UserStatic = Container.get('userModel');
    const GroupModel: GroupStatic = Container.get('groupModel');
    const UserGroupModel: UserGroupStatic = Container.get('userGroupModel');
    const RoleModel: RoleStatic = Container.get('roleModel');
    const PermissionModel: PermissionStatic = Container.get('permissionModel');
    const RolePermissionModel: RolePermissionStatic = Container.get('rolePermissionModel');
    const FolderModel: FolderStatic = Container.get('folderModel');
    const InstructorModel: InstructorStatic = Container.get('instructorModel');
    const SkillModel: SkillStatic = Container.get('skillModel');
    const InstructorRequestModel: InstructorRequestStatic = Container.get('instructorRequestModel');
    const CourseModel: CourseStatic = Container.get('courseModel');
    const LearningGoalModel: LearningGoalStatic = Container.get('learningGoalModel');
    const RequiredSkillModel: RequiredSkillStatic = Container.get('requiredSkillModel');
    const CategoryModel: CategoryStatic = Container.get('categoryModel');
    const AreaModel: AreaStatic = Container.get('areaModel');
    const CourseCategoryModel: CourseCategoryStatic = Container.get('courseCategoryModel');
    const JobTitleModel: JobTitleStatic = Container.get('jobTitleModel');
    const JobCompetenceModel: JobCompetenceStatic = Container.get('jobCompetenceModel');
    const JobTitleJobCompetenceModel: JobTitleJobCompetenceStatic = Container.get('jobTitleJobCompetenceModel');

    /**
     * N:M | User Group
     */
    UserModel.belongsToMany(GroupModel, { through: UserGroupModel, foreignKey: 'user_id', as: 'crew' });
    GroupModel.belongsToMany(UserModel, { through: UserGroupModel, foreignKey: 'team_id', as: 'members' });
    /**
     * N:M | Role Permission
     */
    RoleModel.belongsToMany(PermissionModel, {
      through: RolePermissionModel,
      foreignKey: 'role_id',
      as: 'permissions',
    });
    PermissionModel.belongsToMany(RoleModel, {
      through: RolePermissionModel,
      foreignKey: 'permission_id',
      as: 'roles',
    });
    /**
     *  1:M | Role User
     */
    RoleModel.hasMany(UserModel, { foreignKey: 'role_id', as: 'user' });
    UserModel.belongsTo(RoleModel, { as: 'role' });
    /**
     *  1:M | Folder User
     */
    FolderModel.hasMany(UserModel, { foreignKey: 'folder_id' });
    UserModel.belongsTo(FolderModel);
    /**
     *  1:M | Instructor Skill
     */
    InstructorModel.hasMany(SkillModel, { foreignKey: 'instructor_id', onDelete: 'cascade', as: 'skills' });
    SkillModel.belongsTo(InstructorModel);
    /**
     *  1:1 | Instructor User
     */
    UserModel.hasOne(InstructorModel, { foreignKey: 'user_id' });
    InstructorModel.belongsTo(UserModel, { as: 'user' });
    /**
     *  1:M | InstructorRequest User
     */
    UserModel.hasMany(InstructorRequestModel, { foreignKey: 'user_id', as: 'instructor_requests' });
    InstructorRequestModel.belongsTo(UserModel, { as: 'user' });
    /**
     *  1:M | Instructor Course
     */
    InstructorModel.hasMany(CourseModel, { foreignKey: 'instructor_id', as: 'courses' });
    CourseModel.belongsTo(InstructorModel, { as: 'instructor' });
    /**
     *  1:M | Course LearningGoal
     */
    CourseModel.hasMany(LearningGoalModel, { foreignKey: 'course_id', as: 'learning_goals' });
    LearningGoalModel.belongsTo(CourseModel, { as: 'course' });
    /**
     *  1:M | Course RequiredSkill
     */
    CourseModel.hasMany(RequiredSkillModel, { foreignKey: 'course_id', as: 'required_skills' });
    RequiredSkillModel.belongsTo(CourseModel, { as: 'course' });
    /**
     *  1:M | Area Group
     */
    AreaModel.hasMany(GroupModel, { foreignKey: 'area_id', as: 'groups' });
    GroupModel.belongsTo(AreaModel, { as: 'area' });
    /**
     * N:M | Course Category
     */
    CourseModel.belongsToMany(CategoryModel, {
      through: CourseCategoryModel,
      foreignKey: 'course_id',
      as: 'categories',
    });
    CategoryModel.belongsToMany(CourseModel, {
      through: CourseCategoryModel,
      foreignKey: 'category_id',
      as: 'courses',
    });
    /**
     *  1:M | JobTitle User
     */
    JobTitleModel.hasMany(UserModel, { foreignKey: 'job_title_id', as: 'user' });
    UserModel.belongsTo(JobTitleModel, { as: 'job_title' });
    /**
     * N:M | JobTitle JobCompetence
     */
    JobTitleModel.belongsToMany(JobCompetenceModel, {
      through: JobTitleJobCompetenceModel,
      foreignKey: 'job_title_id',
      as: 'competencies',
    });
    JobCompetenceModel.belongsToMany(JobTitleModel, {
      through: JobTitleJobCompetenceModel,
      foreignKey: 'job_competence_id',
      as: 'job_titles',
    });
  } catch (e) {
    LoggerInstance.error('🔴 Error on db Relationships loader: %o', e);
    throw e;
  }
};
