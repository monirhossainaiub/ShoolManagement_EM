import { Role } from "../model/role.model";
import RoleRepository from "../repository/role.repository";


class RoleService {
  private static roleService: RoleService;
  private roleRepository = RoleRepository.getInstance();

  private constructor() {}

  public static getInstance() {
    if (!this.roleService) {
      this.roleService = new RoleService();
    }
    return this.roleService;
  }

  public async getAll(active?: boolean): Promise<Role[]> {
    return await this.roleRepository.getAll(active);
  }

  public async getById(id: number): Promise<Role | null> {
    return await this.roleRepository.getById(id);
  }

  public async create(role: Role): Promise<Role | null> {
    return await this.roleRepository.create(role);
  }

  public async update(id: number, role: Role): Promise<Role | null> {
    return await this.roleRepository.update(id, role);
  }

  public async delete(id: number): Promise<boolean> {
    return await this.roleRepository.delete(id);
  }
  
  public async isExist(name: string, id?: number): Promise<boolean>{
    return await this.roleRepository.isExist(name, id);
  }
}

export default RoleService;
