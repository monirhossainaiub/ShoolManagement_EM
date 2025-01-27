import { Model, DataTypes } from 'sequelize';
import sequelize from '../manager/db.manager';
import { CommonFields } from './audit.model';

export class Shift extends Model {
  public id!: number;
  public name!: string;
  public active!: boolean;
  public description!: string;
  public startTime!: string; // Start time of the shift (e.g., 09:00:00)
  public endTime!: string;   // End time of the shift (e.g., 18:00:00)
}

Shift.init(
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
    active: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
    },
    startTime: {
      type: DataTypes.TIME, // TIME type for storing only time values
      allowNull: false,     // Make this field mandatory
    },
    endTime: {
      type: DataTypes.TIME, // TIME type for storing only time values
      allowNull: false,     // Make this field mandatory
    },
    ...CommonFields,
  },
  {
    sequelize,
    tableName: 'shifts', // Ensure the correct table name
    validate: {
      endTimeAfterStartTime() {
        const startTime = (this as any).startTime as string; // Cast `this` to `any` to access fields
        const endTime = (this as any).endTime as string;     // Cast `this` to `any` to access fields

        if (endTime <= startTime) {
          throw new Error('End time must be later than start time.');
        }
      },
    },
  }
);
