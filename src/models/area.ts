import { DataTypes, Sequelize } from 'sequelize';
import { AreaStatic } from '../interfaces/IArea';

export default function UserFactory(sequelize: Sequelize): AreaStatic {
  return <AreaStatic>sequelize.define(
    'Area',
    {
      // attributes
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        unique: true,
      },
      title: {
        type: DataTypes.STRING,
      },
      description: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      uid: {
        type: DataTypes.STRING,
      },
      color: {
        type: DataTypes.STRING,
      },
    },
    {
      // options
      underscored: true,
      paranoid: true,
      tableName: 'area',
    },
  );
}
