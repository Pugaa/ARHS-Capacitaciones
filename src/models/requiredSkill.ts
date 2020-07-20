import { DataTypes, Sequelize } from 'sequelize';
import { RequiredSkillStatic } from '../interfaces/ICourse';

export default function UserFactory(sequelize: Sequelize): RequiredSkillStatic {
  return <RequiredSkillStatic>sequelize.define(
    'RequiredSkill',
    {
      // attributes
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        unique: true,
      },
      course_id: {
        type: DataTypes.INTEGER,
      },
      requirement: {
        type: DataTypes.STRING,
      },
    },
    {
      // options
      timestamps: false,
      underscored: true,
      tableName: 'required_skill',
    },
  );
}
