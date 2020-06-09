import { DataTypes, Sequelize } from 'sequelize';
import { UserStatic } from '../interfaces/IUser';

export default function UserFactory(sequelize: Sequelize): UserStatic {
  return <UserStatic>sequelize.define(
    'users',
    {
      // attributes
      first_name: {
        type: DataTypes.STRING,
      },
      last_name: {
        type: DataTypes.STRING,
      },
      email: {
        type: DataTypes.STRING,
      },
      age: {
        type: DataTypes.INTEGER,
      },
    },
    {
      underscored: true,
      // options
    },
  );
}
