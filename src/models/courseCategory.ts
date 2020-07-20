import { DataTypes, Sequelize } from 'sequelize';
import { CourseCategoryStatic } from '../interfaces/ICourse';

export default function UserFactory(sequelize: Sequelize): CourseCategoryStatic {
  return <CourseCategoryStatic>sequelize.define(
    'CourseCategory',
    {
      // attributes
      course_id: {
        type: DataTypes.INTEGER,
      },
      category_id: {
        type: DataTypes.INTEGER,
      },
    },
    {
      // options
      timestamps: true,
      underscored: true,
      tableName: 'course_category',
    },
  );
}
