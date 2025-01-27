import { Model, DataTypes } from 'sequelize';
import sequelize from '../manager/db.manager';
import { CommonFields } from './audit.model';

export class Group extends Model {
  public id!: number;
  public name!: string;
  public description!: string;
}

Group.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    ...CommonFields, 
  },
  {
    sequelize,
    tableName: 'groups', // Ensure the correct table name
  }
);
