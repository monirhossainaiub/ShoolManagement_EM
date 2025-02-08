import { Model, DataTypes, Association } from "sequelize";
import sequelize from "../manager/db.manager";
import { CommonFields } from "./audit.model";
import { RoomType } from "./room-type.model";
import { Hostel } from "./hostel.model";


export class HostelRoom extends Model {
  public id!: number;
  public number!: string;
  public active!: boolean;
  public hostelId!: number;
  public roomTypeId!: number;
  public numberOfBed!: number;
  public costPerBed!: number;
  public description!: string | null;

  // Associations
  public hostel?: Hostel; // Add this property for the association
  public roomType?: RoomType; // Add this property for the association

  public static associations: {
    hostel: Association<HostelRoom, Hostel>;
    hostelType: Association<HostelRoom, RoomType>;
  };
}

HostelRoom.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    number: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    hostelId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    roomTypeId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    numberOfBed: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    costPerBed: {
      type: DataTypes.INTEGER,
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
    ...CommonFields, // Adds createdBy, updatedBy, deletedBy, deletedAt
  },
  {
    sequelize,
    tableName: "hostelRooms",
    paranoid: true, // Enable soft delete
  }
);
