import { Hostel } from "../model/hostel.model";
import HostelRepository from "../repository/hostel.repository";

class HostelService {
  private static hostelService: HostelService;
  private hostelRepository = HostelRepository.getInstance();

  private constructor() {}

  public static getInstance() {
    if (!this.hostelService) {
      this.hostelService = new HostelService();
    }
    return this.hostelService;
  }

  public async getAll(): Promise<Hostel[]> {
    return await this.hostelRepository.getAll();
  }

  public async getById(id: number): Promise<Hostel | null> {
    return await this.hostelRepository.getById(id);
  }

  public async create(hostel: Hostel): Promise<Hostel | null> {
    return await this.hostelRepository.create(hostel);
  }

  public async update(id: number, hostel: Hostel): Promise<Hostel | null> {
    return await this.hostelRepository.update(id, hostel);
  }

  public async delete(id: number): Promise<boolean> {
    return await this.hostelRepository.delete(id);
  }
  
  public async isExist(name: string, id?: number): Promise<boolean>{
    return await this.hostelRepository.isExist(name, id);
  }
}

export default HostelService;
