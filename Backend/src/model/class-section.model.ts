import { Interface } from 'readline';
import sequelize from '../manager/db.manager';
import { CommonFields, CommonOptions } from './audit.model';
import { Model, DataTypes } from 'sequelize';

export class ClassSections extends Model {
  public classId!: number;
  public sectionId!: number;
}

// Interface for the Section object within a class
export interface SectionDto {
  id: number;
  name: string;
  active: boolean;
  description: string;
}

// Interface for the mapped Class with Sections
export interface ClassSectionMappedResponseDto {
  id: number;
  name: string;
  description: string;
  sections: SectionDto[]; // Array of associated sections
}


ClassSections.init(
  {
    classId: {
      type: DataTypes.INTEGER,
      references: {
        model: 'classes',
        key: 'id',
      },
    },
    sectionId: {
      type: DataTypes.INTEGER,
      references: {
        model: 'sections',
        key: 'id',
      },
    },
  },
  {
    sequelize,
    tableName: 'class_sections', // Name of the join table
  }
);
