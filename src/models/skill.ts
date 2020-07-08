import { DataTypes, Sequelize } from 'sequelize';
import { SkillStatic } from '../interfaces/IUser';

export default function UserFactory(sequelize: Sequelize): SkillStatic {
  return <SkillStatic>sequelize.define(
    'Skill',
    {
      // attributes
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        unique: true,
      },
      user_id: {
        type: DataTypes.INTEGER,
      },
      description: {
        type: DataTypes.STRING,
      },
    },
    {
      // options
      underscored: true,
      paranoid: true,
      tableName: 'instructor',
    },
  );
}
