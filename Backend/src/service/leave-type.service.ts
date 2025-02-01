import { LeaveType } from "../model/leave-type.model";
import LeaveTypeRepository from "../repository/leave-type.repository";

class LeaveTypeService {
  private static leaveTypeService: LeaveTypeService;
  private leaveTypeRepository = LeaveTypeRepository.getInstance();

  private constructor() {}

  public static getInstance() {
    if (!this.leaveTypeService) {
      this.leaveTypeService = new LeaveTypeService();
    }
    return this.leaveTypeService;
  }

  public async getAll(active?: boolean): Promise<LeaveType[]> {
    return await this.leaveTypeRepository.getAll(active);
  }

  public async getById(id: number): Promise<LeaveType | null> {
    return await this.leaveTypeRepository.getById(id);
  }

  public async create(leaveType: LeaveType): Promise<LeaveType | null> {
    return await this.leaveTypeRepository.create(leaveType);
  }

  public async update(id: number, leaveType: LeaveType): Promise<LeaveType | null> {
    return await this.leaveTypeRepository.update(id, leaveType);
  }

  public async delete(id: number): Promise<boolean> {
    return await this.leaveTypeRepository.delete(id);
  }
  
  public async isExist(name: string, id?: number): Promise<boolean>{
    return await this.leaveTypeRepository.isExist(name, id);
  }
}

export default LeaveTypeService;
