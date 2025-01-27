import { Interface } from 'readline';
import sequelize from '../manager/db.manager';
import { CommonFields, CommonOptions } from './audit.model';
import { Model, DataTypes } from 'sequelize';

export class ClassShifts extends Model {
  public classId!: number;
  public shiftId!: number;
}

// Interface for the Shift object within a class
export interface ShiftDto {
  id: number;
  name: string;
  active: boolean;
  description: string;
}

// Interface for the mapped Class with Shifts
export interface ClassShiftMappedResponseDto {
  id: number;
  name: string;
  description: string;
  shifts: ShiftDto[]; // Array of associated shifts
}


ClassShifts.init(
  {
    classId: {
      type: DataTypes.INTEGER,
      references: {
        model: 'classes',
        key: 'id',
      },
    },
    shiftId: {
      type: DataTypes.INTEGER,
      references: {
        model: 'shifts',
        key: 'id',
      },
    },
  },
  {
    sequelize,
    tableName: 'class_shifts', // Name of the join table
  }
);
