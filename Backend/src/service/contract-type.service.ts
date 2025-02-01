import { ContractType } from "../model/contract-type.model";
import ContractTypeRepository from "../repository/contract-type.repository";

class ContractTypeService {
  private static contractTypeService: ContractTypeService;
  private contractTypeRepository = ContractTypeRepository.getInstance();

  private constructor() {}

  public static getInstance() {
    if (!this.contractTypeService) {
      this.contractTypeService = new ContractTypeService();
    }
    return this.contractTypeService;
  }

  public async getAll(active?: boolean): Promise<ContractType[]> {
    return await this.contractTypeRepository.getAll(active);
  }

  public async getById(id: number): Promise<ContractType | null> {
    return await this.contractTypeRepository.getById(id);
  }

  public async create(contractType: ContractType): Promise<ContractType | null> {
    return await this.contractTypeRepository.create(contractType);
  }

  public async update(id: number, contractType: ContractType): Promise<ContractType | null> {
    return await this.contractTypeRepository.update(id, contractType);
  }

  public async delete(id: number): Promise<boolean> {
    return await this.contractTypeRepository.delete(id);
  }
  
  public async isExist(name: string, id?: number): Promise<boolean>{
    return await this.contractTypeRepository.isExist(name, id);
  }
}

export default ContractTypeService;
