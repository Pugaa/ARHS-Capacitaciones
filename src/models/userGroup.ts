import { DataTypes, Sequelize } from 'sequelize';
import { Model, BuildOptions } from 'sequelize/types';
import { UserGroupStatic } from '../interfaces/IGroup';

export default function UserFactory(sequelize: Sequelize): UserGroupStatic {
  return <UserGroupStatic>sequelize.define(
    'UserGroup',
    {
      user_id: {
        type: DataTypes.INTEGER,
      },
      team_id: {
        type: DataTypes.INTEGER,
      },
    },
    {
      // options
      timestamps: false,
      underscored: true,
      tableName: 'user_team',
    },
  );
}
