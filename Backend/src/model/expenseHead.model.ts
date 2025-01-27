import { Model, DataTypes } from 'sequelize';
import sequelize from '../manager/db.manager';
import { CommonFields } from './audit.model';

export class ExpenseHead extends Model {
  public id!: number;
  public name!: string;
  public active!: boolean;
  public description!: string;
}

ExpenseHead.init(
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
    ...CommonFields, 
  },
  {
    sequelize,
    tableName: 'expenseHeads', // Ensure the correct table name
  }
);
