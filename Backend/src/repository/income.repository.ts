import { Op, Optional } from "sequelize";
import { Income } from "../model/income.model";
import { IncomeHead } from "../model/incomeHead.model";
import { PaymentMethod } from "../model/paymentMethod.model";

class IncomeRepository {
  private static incomeRepository: IncomeRepository;

  private constructor() {}

  // Singleton pattern to ensure only one instance of the repository
  public static getInstance(): IncomeRepository {
    if (!this.incomeRepository) {
      this.incomeRepository = new IncomeRepository();
    }
    return this.incomeRepository;
  }

  // Get all income entries, including associated IncomeHead and PaymentMethod
  public async getAll(): Promise<any[]> {
    const results = await Income.findAll({
      include: [
        {
          model: IncomeHead,
          as: "incomeHead", // Ensure this matches the alias defined in the association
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

    return results.map((income) => ({
      ...income,
      head: income.incomeHead?.name || null,
      paymentMethodName: income.paymentMethod?.name || null,
      incomeHead: undefined, // Remove nested incomeHead
      paymentMethod: undefined, // Remove nested paymentMethod
    }));
  }

  // Get a single income entry by its ID
  public async getById(id: number): Promise<any | null> {
    const result = await Income.findByPk(id, {
      include: [
        {
          model: IncomeHead,
          as: "incomeHead", // Ensure this matches the alias defined in the association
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
          head: result.incomeHead?.name || null,
          paymentMethodName: result.paymentMethod?.name || null,
          incomeHead: undefined, // Remove nested incomeHead
          paymentMethod: undefined, // Remove nested paymentMethod
        }
      : null; // Return null if no result found
  }

  // Create a new income entry
  public async create(income: Partial<Income>): Promise<Income> {
    const result = await Income.create(income as Optional<Income, "id">);
    return result.get() as Income; // Return the created plain object
  }

  // Update an existing income entry by ID
  public async update(
    id: number,
    income: Partial<Income>
  ): Promise<Income | null> {
    const [rowsUpdated] = await Income.update(income, { where: { id } });

    // Check if any row was updated
    if (rowsUpdated > 0) {
      const updatedIncome = await Income.findByPk(id);
      return updatedIncome ? (updatedIncome.get() as Income) : null;
    }
    return null; // No rows were updated
  }

  // Soft delete an income entry by ID
  public async delete(id: number): Promise<boolean> {
    const income = await Income.findByPk(id);
    if (income) {
      await income.destroy(); // Soft deletes the entry
      return true;
    }
    return false;
  }

  // Check if an income entry with the same transaction reference exists, optionally excluding a specific ID
  public async isExist(transactionRef: string, id?: number): Promise<boolean> {
    const existingIncome = await Income.findOne({
      where: {
        transactionRef,
        ...(id ? { id: { [Op.ne]: id } } : {}), // Exclude the current income by ID if provided
      },
    });
    return !!existingIncome; // Return true if an entry exists, otherwise false
  }
}

export default IncomeRepository;
