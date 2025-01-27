import { Op, Optional } from "sequelize";
import { Expense } from "../model/expense.model";
import { ExpenseHead } from "../model/expenseHead.model";
import { PaymentMethod } from "../model/paymentMethod.model";

class ExpenseRepository {
  private static expenseRepository: ExpenseRepository;

  private constructor() {}

  // Singleton pattern to ensure only one instance of the repository
  public static getInstance(): ExpenseRepository {
    if (!this.expenseRepository) {
      this.expenseRepository = new ExpenseRepository();
    }
    return this.expenseRepository;
  }

  // Get all expense entries
public async getAll(): Promise<any[]> {
    const results = await Expense.findAll({
      include: [
        {
          model: ExpenseHead,
          as: "expenseHead", // Ensure this matches the alias defined in the association
          attributes: ["id", "name"], // Fetch only necessary fields
        },
        {
          model: PaymentMethod,
          as: "paymentMethod", // Ensure this matches the alias defined in the association
          attributes: ["id", "name"], // Fetch only necessary fields
        },
      ],
      order: [["date", "DESC"]],
      raw: true, // Return plain objects
      nest: true, // Ensure nested data is properly structured
    });

    return results.map((expense) => ({
      ...expense,
      head: expense.expenseHead?.name || null,
      paymentMethodName: expense.paymentMethod?.name || null,
      expenseHead: undefined, // Remove nested expenseHead
      paymentMethod: undefined, // Remove nested paymentMethod
    }));
  }

  // Get a single expense entry by its ID
public async getById(id: number): Promise<any | null> {
    const result = await Expense.findByPk(id, {
      include: [
        {
          model: ExpenseHead,
          as: "expenseHead", // Ensure this matches the alias defined in the association
          attributes: ["id", "name"], // Fetch only necessary fields
        },
        {
          model: PaymentMethod,
          as: "paymentMethod", // Ensure this matches the alias defined in the association
          attributes: ["id", "name"], // Fetch only necessary fields
        },
      ],
      raw: true, // Return plain objects
      nest: true, // Ensure nested data is properly structured
    });

    // If result is found, return mapped result
    return result
      ? {
          ...result,
          head: result.expenseHead?.name || null,
          paymentMethodName: result.paymentMethod?.name || null,
          expenseHead: undefined, // Remove nested expenseHead
          paymentMethod: undefined, // Remove nested paymentMethod
        }
      : null; // Return null if no result found
  }

  // Create a new expense entry
  public async create(expense: Partial<Expense>): Promise<Expense> {
    const result = await Expense.create(expense as Optional<Expense, "id">);
    return result.get() as Expense; // Return the created plain object
  }

  // Update an existing expense entry by ID
  public async update(
    id: number,
    expense: Partial<Expense>
  ): Promise<Expense | null> {
    const [rowsUpdated] = await Expense.update(expense, { where: { id } });

    // Check if any row was updated
    if (rowsUpdated > 0) {
      const updatedExpense = await Expense.findByPk(id);
      return updatedExpense ? (updatedExpense.get() as Expense) : null;
    }
    return null; // No rows were updated
  }

  // Soft delete an expense entry by ID
  public async delete(id: number): Promise<boolean> {
    const expense = await Expense.findByPk(id);
    if (expense) {
      await expense.destroy(); // Soft deletes the entry
      return true;
    }
    return false;
  }

  // Check if an expense entry with the same transaction reference exists, optionally excluding a specific ID
  public async isExist(transactionRef: string, id?: number): Promise<boolean> {
    const existingExpense = await Expense.findOne({
      where: {
        transactionRef,
        ...(id ? { id: { [Op.ne]: id } } : {}), // Exclude the current expense by ID if provided
      },
    });
    return !!existingExpense; // Return true if an entry exists, otherwise false
  }
  
}

export default ExpenseRepository;
