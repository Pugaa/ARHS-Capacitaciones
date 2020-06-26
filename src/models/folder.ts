import { DataTypes, Sequelize } from 'sequelize';
import { FolderStatic } from '../interfaces/IFolder';

export default function UserFactory(sequelize: Sequelize): FolderStatic {
  return <FolderStatic>sequelize.define(
    'Folder',
    {
      // attributes
      name: {
        type: DataTypes.STRING,
      },
      parent_id: {
        type: DataTypes.INTEGER,
      },
    },
    {
      // options
      underscored: true,
      paranoid: true,
      tableName: 'folder',
    },
  );
}
