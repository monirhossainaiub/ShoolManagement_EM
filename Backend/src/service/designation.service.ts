import { Designation } from '../model/designation.model';
import DesignationRepository from '../repository/designation.repository';

class DesignationService {
  private static designationService: DesignationService;
  private designationRepository = DesignationRepository.getInstance();

  private constructor() {}

  public static getInstance() {
    if (!this.designationService) {
      this.designationService = new DesignationService();
    }
    return this.designationService;
  }

  public async getAll(active?: boolean): Promise<Designation[]> {
    return await this.designationRepository.getAll(active);
  }

  public async getById(id: number): Promise<Designation | null> {
    return await this.designationRepository.getById(id);
  }

  public async create(designation: Designation): Promise<Designation | null> {
    return await this.designationRepository.create(designation);
  }

  public async update(id: number, designation: Designation): Promise<Designation | null> {
    return await this.designationRepository.update(id, designation);
  }

  public async delete(id: number): Promise<boolean> {
    return await this.designationRepository.delete(id);
  }
  
  public async isExist(name: string, id?: number): Promise<boolean>{
    return await this.designationRepository.isExist(name, id);
  }
}

export default DesignationService;
