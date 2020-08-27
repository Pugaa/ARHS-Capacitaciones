import { DataTypes, Sequelize } from 'sequelize';
import { GroupStatic } from '../interfaces/IGroup';

export default function UserFactory(sequelize: Sequelize): GroupStatic {
  return <GroupStatic>sequelize.define(
    'Group',
    {
      // attributes
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        unique: true,
        autoIncrement: true,
      },
      area_id: {
        type: DataTypes.INTEGER,
      },
      name: {
        type: DataTypes.STRING,
        unique: true,
      },
      description: {
        type: DataTypes.STRING,
      },
      thumbnail: {
        type: DataTypes.STRING,
      },
      is_active: {
        type: DataTypes.BOOLEAN,
      },
    },
    {
      // options
      paranoid: true,
      underscored: true,
      tableName: 'team',
    },
  );
}
