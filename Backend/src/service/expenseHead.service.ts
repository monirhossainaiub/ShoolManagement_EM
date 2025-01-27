import { ExpenseHead } from '../model/expenseHead.model';
import ExpenseHeadRepository from '../repository/expenseHead.repository';

class ExpenseHeadService {
  private static expenseHeadService: ExpenseHeadService;
  private expenseHeadRepository = ExpenseHeadRepository.getInstance();

  private constructor() {}

  public static getInstance() {
    if (!this.expenseHeadService) {
      this.expenseHeadService = new ExpenseHeadService();
    }
    return this.expenseHeadService;
  }

  public async getAll(active?: boolean): Promise<ExpenseHead[]> {
    return await this.expenseHeadRepository.getAll(active);
  }

  public async getById(id: number): Promise<ExpenseHead | null> {
    return await this.expenseHeadRepository.getById(id);
  }

  public async create(expenseHead: ExpenseHead): Promise<ExpenseHead | null> {
    return await this.expenseHeadRepository.create(expenseHead);
  }

  public async update(id: number, expenseHead: ExpenseHead): Promise<ExpenseHead | null> {
    return await this.expenseHeadRepository.update(id, expenseHead);
  }

  public async delete(id: number): Promise<boolean> {
    return await this.expenseHeadRepository.delete(id);
  }
  
  public async isExist(name: string, id?: number): Promise<boolean>{
    return await this.expenseHeadRepository.isExist(name, id);
  }
}

export default ExpenseHeadService;
