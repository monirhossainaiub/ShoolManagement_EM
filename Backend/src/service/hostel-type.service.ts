import { HostelType } from "../model/hostel-type.model";
import HostelTypeRepository from "../repository/hostel-type.repository";

class HostelTypeService {
  private static hostelTypeService: HostelTypeService;
  private hostelTypeRepository = HostelTypeRepository.getInstance();

  private constructor() {}

  public static getInstance() {
    if (!this.hostelTypeService) {
      this.hostelTypeService = new HostelTypeService();
    }
    return this.hostelTypeService;
  }

  public async getAll(active?: boolean): Promise<HostelType[]> {
    return await this.hostelTypeRepository.getAll(active);
  }

  public async getById(id: number): Promise<HostelType | null> {
    return await this.hostelTypeRepository.getById(id);
  }

  public async create(hostelType: HostelType): Promise<HostelType | null> {
    return await this.hostelTypeRepository.create(hostelType);
  }

  public async update(id: number, hostelType: HostelType): Promise<HostelType | null> {
    return await this.hostelTypeRepository.update(id, hostelType);
  }

  public async delete(id: number): Promise<boolean> {
    return await this.hostelTypeRepository.delete(id);
  }
  
  public async isExist(name: string, id?: number): Promise<boolean>{
    return await this.hostelTypeRepository.isExist(name, id);
  }
}

export default HostelTypeService;
