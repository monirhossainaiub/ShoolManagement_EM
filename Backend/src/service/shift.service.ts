import { Shift } from '../model/shift.model';
import ShiftRepository from '../repository/shift.repository';

class ShiftService {
  private static shiftService: ShiftService;
  private shiftRepository = ShiftRepository.getInstance();

  private constructor() {}

  public static getInstance() {
    if (!this.shiftService) {
      this.shiftService = new ShiftService();
    }
    return this.shiftService;
  }

  public async getAll(active?: boolean): Promise<Shift[]> {
    return await this.shiftRepository.getAll(active);
  }

  public async getById(id: number): Promise<Shift | null> {
    return await this.shiftRepository.getById(id);
  }

  public async create(shift: Shift): Promise<Shift | null> {
    return await this.shiftRepository.create(shift);
  }

  public async update(id: number, shift: Shift): Promise<Shift | null> {
    return await this.shiftRepository.update(id, shift);
  }

  public async delete(id: number): Promise<boolean> {
    return await this.shiftRepository.delete(id);
  }
  
  public async isExist(name: string, id?: number): Promise<boolean>{
    return await this.shiftRepository.isExist(name, id);
  }
}

export default ShiftService;
