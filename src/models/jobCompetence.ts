import { DataTypes, Sequelize } from 'sequelize';
import { JobCompetenceStatic } from '../interfaces/IJobTitle';

export default function UserFactory(sequelize: Sequelize): JobCompetenceStatic {
  return <JobCompetenceStatic>sequelize.define(
    'JobCompetence',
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
      type: {
        type: DataTypes.ENUM('soft', 'technical', 'cardinal'),
      },
    },
    {
      // options
      underscored: true,
      paranoid: true,
      tableName: 'job_competence',
    },
  );
}
