import { DataTypes, Sequelize } from 'sequelize';
import { UserStatic } from '../interfaces/IUser';

export default function UserFactory(sequelize: Sequelize): UserStatic {
  return <UserStatic>sequelize.define(
    'Users',
    {
      // attributes
      role_id: {
        type: DataTypes.INTEGER,
      },
      first_name: {
        type: DataTypes.STRING,
      },
      last_name: {
        type: DataTypes.STRING,
      },
      email: {
        type: DataTypes.STRING,
        unique: true,
      },
      username: {
        type: DataTypes.STRING,
        unique: true,
      },
      password: {
        type: DataTypes.STRING,
      },
      is_active: {
        type: DataTypes.BOOLEAN,
      },
      department: {
        type: DataTypes.BOOLEAN,
      },
      job_title: {
        type: DataTypes.BOOLEAN,
      },
      phone: {
        type: DataTypes.BOOLEAN,
      },
      city: {
        type: DataTypes.BOOLEAN,
      },
      region: {
        type: DataTypes.BOOLEAN,
      },
      hiring_date: {
        type: DataTypes.DATE,
      },
      employee_code: {
        type: DataTypes.STRING,
      },
      photo: {
        type: DataTypes.STRING,
      },
      folder_path: {
        type: DataTypes.STRING,
      },
    },
    {
      // options
      underscored: true,
    },
  );
}
