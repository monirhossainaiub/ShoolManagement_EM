import { Model, DataTypes, Association } from "sequelize";
import sequelize from "../manager/db.manager";
import { CommonFields } from "./audit.model";
import { PaymentMethod } from "./paymentMethod.model";
import { IncomeHead } from "./incomeHead.model";

export class Income extends Model {
  public id!: number;
  public headId!: number;
  public paymentMethodId!: number;
  public date!: Date;
  public amount!: number;
  public transactionRef!: string | null;
  public description!: string | null;

  // Associations
  public incomeHead?: IncomeHead; // Add this property for the association
  public paymentMethod?: PaymentMethod; // Add this property for the association

  public static associations: {
    incomeHead: Association<Income, IncomeHead>;
    paymentMethod: Association<Income, PaymentMethod>;
  };
}

Income.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    headId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    paymentMethodId: {
      type: DataTypes.INTEGER,
      allowNull: false, // Ensure a payment method is always associated
    },
    date: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    amount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    transactionRef: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    description: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    ...CommonFields, // Adds createdBy, updatedBy, deletedBy, deletedAt
  },
  {
    sequelize,
    tableName: "incomes",
    paranoid: true, // Enable soft delete
  }
);

// Define the association with PaymentMethod
//Income.belongsTo(PaymentMethod, { foreignKey: 'paymentMethodId', as: 'PaymentMethod' });
