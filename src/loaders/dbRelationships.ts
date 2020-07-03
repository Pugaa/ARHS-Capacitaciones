import { Container } from 'typedi';
import LoggerInstance from './logger';
import { Sequelize } from 'sequelize/types';
import { UserStatic } from '../interfaces/IUser';
import { GroupStatic, UserGroupStatic } from '../interfaces/IGroup';
import { RoleStatic, PermissionStatic, RolePermissionStatic } from '../interfaces/IRolePermission';

export default async () => {
  try {
    /**
     * USER MODEL N:M RELATIONSHIP
     */
    const UserModel: UserStatic = Container.get('userModel');
    const GroupModel: GroupStatic = Container.get('groupModel');
    const UserGroupModel: UserGroupStatic = Container.get('userGroupModel');

    UserModel.belongsToMany(GroupModel, { through: UserGroupModel, foreignKey: 'user_id', as: 'crew' });
    GroupModel.belongsToMany(UserModel, { through: UserGroupModel, foreignKey: 'team_id', as: 'members' });

    /**
     * ROLE PERMISSION N:M RELATIONSHIP
     */
    const RoleModel: RoleStatic = Container.get('roleModel');
    const PermissionModel: PermissionStatic = Container.get('permissionModel');
    const RolePermissionModel: RolePermissionStatic = Container.get('rolePermissionModel');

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
  } catch (e) {
    LoggerInstance.error('🔴 Error on db Relationships loader: %o', e);
    throw e;
  }
};
