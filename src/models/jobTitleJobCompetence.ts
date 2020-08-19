import { DataTypes, Sequelize } from 'sequelize';
import { JobTitleJobCompetenceStatic } from '../interfaces/IJobTitle';

export default function UserFactory(sequelize: Sequelize): JobTitleJobCompetenceStatic {
  return <JobTitleJobCompetenceStatic>sequelize.define(
    'JobTitleJobCompetence',
    {
      // attributes
      job_title_id: {
        type: DataTypes.INTEGER,
      },
      job_competence_id: {
        type: DataTypes.INTEGER,
      },
    },
    {
      // options
      underscored: true,
      timestamps: false,
      tableName: 'job_title_job_competence',
    },
  );
}
