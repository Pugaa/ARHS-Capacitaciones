import { DataTypes, Sequelize } from 'sequelize';
import { RolePermissionStatic } from '../interfaces/IRolePermission';

export default function UserFactory(sequelize: Sequelize): RolePermissionStatic {
  return <RolePermissionStatic>sequelize.define(
    'RolePermission',
    {
      role_id: {
        type: DataTypes.INTEGER,
      },
      permission_id: {
        type: DataTypes.INTEGER,
      },
    },
    {
      // options
      timestamps: false,
      underscored: true,
      tableName: 'role_permission',
    },
  );
}
