import { Group } from '../model/group.model';
import GroupRepository from '../repository/group.repository';

class GroupService {
  private static groupService: GroupService;
  private groupRepository = GroupRepository.getInstance();

  private constructor() {}

  public static getInstance() {
    if (!this.groupService) {
      this.groupService = new GroupService();
    }
    return this.groupService;
  }

  public async getAll(active?: boolean): Promise<Group[]> {
    return await this.groupRepository.getAll(active);
  }

  public async getById(id: number): Promise<Group | null> {
    return await this.groupRepository.getById(id);
  }

  public async create(group: any): Promise<Group | null> {
    return await this.groupRepository.create(group);
  }

  public async update(id: number, group: Group): Promise<Group | null> {
    return await this.groupRepository.update(id, group);
  }

  public async delete(id: number): Promise<boolean> {
    return await this.groupRepository.delete(id);
  }
  
  public async isExist(name: string, id?: number): Promise<boolean>{
    return await this.groupRepository.isExist(name, id);
  }
}

export default GroupService;
