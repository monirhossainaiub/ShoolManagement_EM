import { Income } from '../model/income.model';
import IncomeRepository from '../repository/income.repository';

class IncomeService {
  private static incomeService: IncomeService;
  private incomeRepository = IncomeRepository.getInstance();

  private constructor() {}

  public static getInstance() {
    if (!this.incomeService) {
      this.incomeService = new IncomeService();
    }
    return this.incomeService;
  }

  public async getAll(): Promise<Income[]> {
    return await this.incomeRepository.getAll();
  }

  public async getById(id: number): Promise<Income | null> {
    return await this.incomeRepository.getById(id);
  }

  public async create(income: Income): Promise<Income | null> {
    return await this.incomeRepository.create(income);
  }

  public async update(id: number, income: Income): Promise<Income | null> {
    return await this.incomeRepository.update(id, income);
  }

  public async delete(id: number): Promise<boolean> {
    return await this.incomeRepository.delete(id);
  }
  
  public async isExist(transactionRef: string, id?: number): Promise<boolean>{
    return await this.incomeRepository.isExist(transactionRef, id);
  }
}

export default IncomeService;
