import { DataTypes, Sequelize } from 'sequelize';
import { CourseStatic } from '../interfaces/ICourse';

export default function UserFactory(sequelize: Sequelize): CourseStatic {
  return <CourseStatic>sequelize.define(
    'Course',
    {
      // attributes
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        unique: true,
      },
      instructor_id: {
        type: DataTypes.INTEGER,
      },
      title: {
        type: DataTypes.STRING,
      },
      description: {
        type: DataTypes.STRING,
      },
      thumbnail: {
        type: DataTypes.STRING,
      },
      cost: {
        type: DataTypes.DOUBLE,
      },
      is_public: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      validated: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      type: {
        type: DataTypes.ENUM('face_to_face', 'public_online', 'private_online'),
      },
      reward_points: {
        type: DataTypes.MEDIUMINT,
      },
    },
    {
      // options
      underscored: true,
      paranoid: true,
      tableName: 'course',
    },
  );
}
