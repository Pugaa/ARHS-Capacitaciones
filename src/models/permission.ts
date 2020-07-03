import { DataTypes, Sequelize } from 'sequelize';
import { PermissionStatic } from '../interfaces/IRolePermission';

export default function UserFactory(sequelize: Sequelize): PermissionStatic {
  return <PermissionStatic>sequelize.define(
    'Permission',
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
      tableName: 'permission',
    },
  );
}
