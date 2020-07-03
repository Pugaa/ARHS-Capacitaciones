import { DataTypes, Sequelize } from 'sequelize';
import { RoleStatic } from '../interfaces/IRolePermission';

export default function UserFactory(sequelize: Sequelize): RoleStatic {
  return <RoleStatic>sequelize.define(
    'Role',
    {
      // attributes
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        unique: true,
      },
      name: {
        type: DataTypes.STRING,
      },
    },
    {
      // options
      underscored: true,
      paranoid: true,
      tableName: 'role',
    },
  );
}
