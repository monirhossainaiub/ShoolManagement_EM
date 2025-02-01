import { Department } from '../model/department.model';
import DepartmentRepository from '../repository/department.repository';

class DepartmentService {
  private static departmentService: DepartmentService;
  private departmentRepository = DepartmentRepository.getInstance();

  private constructor() {}

  public static getInstance() {
    if (!this.departmentService) {
      this.departmentService = new DepartmentService();
    }
    return this.departmentService;
  }

  public async getAll(active?: boolean): Promise<Department[]> {
    return await this.departmentRepository.getAll(active);
  }

  public async getById(id: number): Promise<Department | null> {
    return await this.departmentRepository.getById(id);
  }

  public async create(department: Department): Promise<Department | null> {
    return await this.departmentRepository.create(department);
  }

  public async update(id: number, department: Department): Promise<Department | null> {
    return await this.departmentRepository.update(id, department);
  }

  public async delete(id: number): Promise<boolean> {
    return await this.departmentRepository.delete(id);
  }
  
  public async isExist(name: string, id?: number): Promise<boolean>{
    return await this.departmentRepository.isExist(name, id);
  }
}

export default DepartmentService;
