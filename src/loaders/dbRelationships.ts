import { Container } from 'typedi';
import LoggerInstance from './logger';
import { Sequelize } from 'sequelize/types';
import { UserStatic, InstructorStatic, SkillStatic, User, InstructorRequestStatic } from '../interfaces/IUser';
import { GroupStatic, UserGroupStatic } from '../interfaces/IGroup';
import { RoleStatic, PermissionStatic, RolePermissionStatic } from '../interfaces/IRolePermission';
import { FolderStatic } from '../interfaces/IFolder';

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
  } catch (e) {
    LoggerInstance.error('🔴 Error on db Relationships loader: %o', e);
    throw e;
  }
};
