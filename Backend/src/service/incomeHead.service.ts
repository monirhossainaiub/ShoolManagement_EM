import { IncomeHead } from '../model/incomeHead.model';
import IncomeHeadRepository from '../repository/incomeHead.repository';

class IncomeHeadService {
  private static incomeHeadService: IncomeHeadService;
  private incomeHeadRepository = IncomeHeadRepository.getInstance();

  private constructor() {}

  public static getInstance() {
    if (!this.incomeHeadService) {
      this.incomeHeadService = new IncomeHeadService();
    }
    return this.incomeHeadService;
  }

  public async getAll(active?: boolean): Promise<IncomeHead[]> {
    return await this.incomeHeadRepository.getAll(active);
  }

  public async getById(id: number): Promise<IncomeHead | null> {
    return await this.incomeHeadRepository.getById(id);
  }

  public async create(incomeHead: IncomeHead): Promise<IncomeHead | null> {
    return await this.incomeHeadRepository.create(incomeHead);
  }

  public async update(id: number, incomeHead: IncomeHead): Promise<IncomeHead | null> {
    return await this.incomeHeadRepository.update(id, incomeHead);
  }

  public async delete(id: number): Promise<boolean> {
    return await this.incomeHeadRepository.delete(id);
  }
  
  public async isExist(name: string, id?: number): Promise<boolean>{
    return await this.incomeHeadRepository.isExist(name, id);
  }
}

export default IncomeHeadService;
