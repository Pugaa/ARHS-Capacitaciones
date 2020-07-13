import { DataTypes, Sequelize } from 'sequelize';
import { InstructorRequestStatic } from '../interfaces/IUser';

export default function UserFactory(sequelize: Sequelize): InstructorRequestStatic {
  return <InstructorRequestStatic>sequelize.define(
    'InstructorRequest',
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
      message: {
        type: DataTypes.STRING,
      },
      was_seen: {
        type: DataTypes.BOOLEAN,
      },
    },
    {
      // options
      underscored: true,
      paranoid: true,
      tableName: 'instructor_request',
    },
  );
}
