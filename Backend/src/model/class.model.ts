
import { Model, DataTypes } from 'sequelize';
import sequelize from '../manager/db.manager';
import { CommonFields } from './audit.model';
import { Group } from './group.model';
import { Section } from './section.model';
import { Shift } from './shift.model';

export class Class extends Model {
  public id!: number;
  public name!: string;
  public description!: string;
  public readonly groups!: Group[]; // Alias for the related Groups
  public readonly sections!: Section[]; // Alias for the related Sections
  public readonly shifts!: Shift[]; // Alias for the related Shifts
}

Class.init(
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
    tableName: 'classes', // Ensure the correct table name
  }
);
