// file.model.ts
import { Model, DataTypes } from 'sequelize';
import sequelize from '../manager/db.manager';
import { CommonFields } from './audit.model';

export class File extends Model {
  public id!: number;
  public filename!: string;
  public mimetype!: string;
  public size!: number;
  public content!: Buffer; // Binary data
}

File.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    filename: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    mimetype: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    size: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },
    content: {
      type: DataTypes.BLOB('long'),// Binary storage
      allowNull: false,
    },
    ...CommonFields,
  },
  {
    sequelize,
    tableName: 'files',
  }
);