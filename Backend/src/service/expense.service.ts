import { Expense } from '../model/expense.model';
import ExpenseRepository from '../repository/expense.repository';

class ExpenseService {
  private static expenseService: ExpenseService;
  private expenseRepository = ExpenseRepository.getInstance();

  private constructor() {}

  public static getInstance() {
    if (!this.expenseService) {
      this.expenseService = new ExpenseService();
    }
    return this.expenseService;
  }

  public async getAll(): Promise<Expense[]> {
    return await this.expenseRepository.getAll();
  }

  public async getById(id: number): Promise<Expense | null> {
    return await this.expenseRepository.getById(id);
  }

  public async create(expense: Expense): Promise<Expense | null> {
    return await this.expenseRepository.create(expense);
  }

  public async update(id: number, expense: Expense): Promise<Expense | null> {
    return await this.expenseRepository.update(id, expense);
  }

  public async delete(id: number): Promise<boolean> {
    return await this.expenseRepository.delete(id);
  }
  
  public async isExist(transactionRef: string, id?: number): Promise<boolean>{
    return await this.expenseRepository.isExist(transactionRef, id);
  }
}

export default ExpenseService;
