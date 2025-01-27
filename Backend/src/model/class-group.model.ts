// import { DataTypes, Model, Optional } from 'sequelize';
import { Interface } from 'readline';
import sequelize from '../manager/db.manager';
import { CommonFields, CommonOptions } from './audit.model';
import { Model, DataTypes } from 'sequelize';

export class ClassGroups extends Model {
  public classId!: number;
  public groupId!: number;
}

// Interface for the Group object within a class
export interface GroupDto {
  id: number;
  name: string;
  description: string;
}

// Interface for the mapped Class with Groups
export interface ClassGroupMappedResponseDto {
  classId: number;
  className: string;
  description: string;
  groups: GroupDto[]; // Array of associated groups
}


ClassGroups.init(
  {
    classId: {
      type: DataTypes.INTEGER,
      references: {
        model: 'classes',
        key: 'id',
      },
    },
    groupId: {
      type: DataTypes.INTEGER,
      references: {
        model: 'groups',
        key: 'id',
      },
    },
  },
  {
    sequelize,
    tableName: 'class_groups', // Name of the join table
  }
);
