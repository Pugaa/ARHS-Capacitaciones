import { DataTypes, Sequelize } from 'sequelize';
import { LearningGoalStatic } from '../interfaces/ICourse';

export default function UserFactory(sequelize: Sequelize): LearningGoalStatic {
  return <LearningGoalStatic>sequelize.define(
    'LearningGoal',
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
      goal: {
        type: DataTypes.STRING,
      },
    },
    {
      // options
      timestamps: false,
      underscored: true,
      tableName: 'learning_goal',
    },
  );
}
