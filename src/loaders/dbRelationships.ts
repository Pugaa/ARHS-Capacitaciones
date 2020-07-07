import { Container } from 'typedi';
import LoggerInstance from './logger';
import { Sequelize } from 'sequelize/types';
import { UserStatic } from '../interfaces/IUser';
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
    RoleModel.hasMany(UserModel, { foreignKey: 'role_id' });
    UserModel.belongsTo(RoleModel);
    /**
     *  1:M | Folder User
     */
    FolderModel.hasMany(UserModel, { foreignKey: 'folder_id' });
    UserModel.belongsTo(FolderModel);
  } catch (e) {
    LoggerInstance.error('🔴 Error on db Relationships loader: %o', e);
    throw e;
  }
};
