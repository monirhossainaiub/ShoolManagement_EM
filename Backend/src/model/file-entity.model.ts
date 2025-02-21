// entity-file.model.ts
import { Model, DataTypes } from 'sequelize';
import sequelize from '../manager/db.manager';
import { File } from './file.model';
import { EntityType } from './enums/entity-type.enum';

export class EntityFile extends Model {
  public entityId!: number; // ID of the entity (e.g., Guardian, Student, Teacher)
  public entityType!: EntityType; // Type of the entity (e.g., EntityType.Guardian)
  public fileId!: number; // ID of the file
}

EntityFile.init(
  {
    entityId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    entityType: {
      type: DataTypes.ENUM(...Object.values(EntityType)), // Use the enum values
      allowNull: false,
    },
    fileId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: File,
        key: 'id',
      },
    },
  },
  {
    sequelize,
    tableName: 'entity_files',
  }
);