import { Model, DataTypes, Association } from "sequelize";
import sequelize from "../manager/db.manager";
import { CommonFields } from "./audit.model";
import { HostelType } from "./hostel-type.model";


export class Hostel extends Model {
  public id!: number;
  public name!: string;
  public active!: boolean;
  public typeId!: number;
  public intake!: number;
  public address!: string;
  public capacity!: number;
  public description!: string | null;

  // Associations
  public hostelType?: HostelType; // Add this property for the association

  public static associations: {
    hostelType: Association<Hostel, HostelType>;
  };
}

Hostel.init(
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
    typeId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    intake: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    address: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    capacity: {
      type: DataTypes.INTEGER,
      allowNull: true,  
    },
    description: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    active: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
    },
    ...CommonFields, // Adds createdBy, updatedBy, deletedBy, deletedAt
  },
  {
    sequelize,
    tableName: "hostels",
    paranoid: true, // Enable soft delete
  }
);
