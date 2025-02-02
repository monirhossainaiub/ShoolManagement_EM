import { FeeHead } from "../model/fee-head.model";
import FeeHeadRepository from "../repository/fee-head.repository";

class FeeHeadService {
  private static feeHeadService: FeeHeadService;
  private feeHeadRepository = FeeHeadRepository.getInstance();

  private constructor() {}

  public static getInstance() {
    if (!this.feeHeadService) {
      this.feeHeadService = new FeeHeadService();
    }
    return this.feeHeadService;
  }

  public async getAll(active?: boolean): Promise<FeeHead[]> {
    return await this.feeHeadRepository.getAll(active);
  }

  public async getById(id: number): Promise<FeeHead | null> {
    return await this.feeHeadRepository.getById(id);
  }

  public async create(feeHead: FeeHead): Promise<FeeHead | null> {
    return await this.feeHeadRepository.create(feeHead);
  }

  public async update(id: number, feeHead: FeeHead): Promise<FeeHead | null> {
    return await this.feeHeadRepository.update(id, feeHead);
  }

  public async delete(id: number): Promise<boolean> {
    return await this.feeHeadRepository.delete(id);
  }
  
  public async isExist(name: string, id?: number): Promise<boolean>{
    return await this.feeHeadRepository.isExist(name, id);
  }
}

export default FeeHeadService;
