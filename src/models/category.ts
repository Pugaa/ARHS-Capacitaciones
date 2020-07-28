import { DataTypes, Sequelize } from 'sequelize';
import { CategoryStatic } from '../interfaces/ICourse';

export default function UserFactory(sequelize: Sequelize): CategoryStatic {
  return <CategoryStatic>sequelize.define(
    'Category',
    {
      // attributes
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        unique: true,
        autoIncrement: true,
      },
      category: {
        unique: true,
        type: DataTypes.STRING,
      },
    },
    {
      // options
      timestamps: true,
      underscored: true,
      tableName: 'category',
    },
  );
}
