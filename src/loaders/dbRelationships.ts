import { Container } from 'typedi';
import LoggerInstance from './logger';
import { Sequelize } from 'sequelize/types';
import { UserStatic } from '../interfaces/IUser';
import { GroupStatic, UserGroupStatic } from '../interfaces/IGroup';

export default async () => {
  try {
    const UserModel: UserStatic = Container.get('userModel');
    const GroupModel: GroupStatic = Container.get('groupModel');
    // const UserGroupModel: UserGroupStatic = Container.get('userGroupModel');

    UserModel.belongsToMany(GroupModel, { through: 'UserGroup', foreignKey: 'user_id' });
    GroupModel.belongsToMany(UserModel, { through: 'UserGroup', foreignKey: 'team_id' });
  } catch (e) {
    LoggerInstance.error('🔴 Error on db Relationships loader: %o', e);
    throw e;
  }
};
