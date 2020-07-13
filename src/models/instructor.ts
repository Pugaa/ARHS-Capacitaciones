import { DataTypes, Sequelize } from 'sequelize';
import { InstructorStatic } from '../interfaces/IUser';

export default function UserFactory(sequelize: Sequelize): InstructorStatic {
  return <InstructorStatic>sequelize.define(
    'Instructor',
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
      certificate: {
        type: DataTypes.STRING,
      },
      is_intern: {
        type: DataTypes.BOOLEAN,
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
