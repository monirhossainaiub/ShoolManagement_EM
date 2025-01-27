import { Model, DataTypes, Association } from "sequelize";
import sequelize from "../manager/db.manager";
import { CommonFields } from "./audit.model";
import { PaymentMethod } from "./paymentMethod.model";
import { ExpenseHead } from "./expenseHead.model";

export class Expense extends Model {
  public id!: number;
  public headId!: number;
  public paymentMethodId!: number; // Foreign key for PaymentMethod
  public date!: Date;
  public amount!: number;
  public transactionRef!: string | null;
  public description!: string | null;

  // Associations
  public expenseHead?: ExpenseHead; // Add this property for the association
  public paymentMethod?: PaymentMethod; // Add this property for the association

  public static associations: {
    expenseHead: Association<Expense, ExpenseHead>;
    paymentMethod: Association<Expense, PaymentMethod>;
  };
}

Expense.init(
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
    tableName: "expenses",
    paranoid: true, // Enable soft delete
  }
);
