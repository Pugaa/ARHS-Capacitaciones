import { DataTypes, Sequelize } from 'sequelize';
import { JobTitleStatic } from '../interfaces/IJobTitle';

export default function UserFactory(sequelize: Sequelize): JobTitleStatic {
  return <JobTitleStatic>sequelize.define(
    'JobTitle',
    {
      // attributes
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        unique: true,
      },
      title: {
        type: DataTypes.STRING,
      },
      description: {
        type: DataTypes.STRING,
        allowNull: true,
      },
    },
    {
      // options
      underscored: true,
      paranoid: true,
      tableName: 'job_title',
    },
  );
}
