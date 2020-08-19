import { DataTypes, Sequelize } from 'sequelize';
import { UserStatic } from '../interfaces/IUser';

export default function UserFactory(sequelize: Sequelize): UserStatic {
  return <UserStatic>sequelize.define(
    'User',
    {
      // attributes
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        unique: true,
      },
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
        type: DataTypes.STRING,
        allowNull: true,
      },
      job_title_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      phone: {
        type: DataTypes.NUMBER,
        allowNull: true,
      },
      city: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      region: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      hiring_date: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      employee_code: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      photo: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      folder_id: {
        type: DataTypes.INTEGER,
      },
    },
    {
      // options
      underscored: true,
      paranoid: true,
      tableName: 'user',
    },
  );
}
