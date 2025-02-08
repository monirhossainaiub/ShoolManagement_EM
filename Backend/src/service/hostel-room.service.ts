import { HostelRoom } from "../model/hostel-room.model";
import HostelRoomRepository from "../repository/hostel-room.repository";

class HostelRoomService {
  private static hostelRoomService: HostelRoomService;
  private hostelRoomRepository = HostelRoomRepository.getInstance();

  private constructor() {}

  public static getInstance() {
    if (!this.hostelRoomService) {
      this.hostelRoomService = new HostelRoomService();
    }
    return this.hostelRoomService;
  }

  public async getAll(): Promise<HostelRoom[]> {
    return await this.hostelRoomRepository.getAll();
  }

  public async getById(id: number): Promise<HostelRoom | null> {
    return await this.hostelRoomRepository.getById(id);
  }

  public async create(hostelRoom: HostelRoom): Promise<HostelRoom | null> {
    return await this.hostelRoomRepository.create(hostelRoom);
  }

  public async update(id: number, hostelRoom: HostelRoom): Promise<HostelRoom | null> {
    return await this.hostelRoomRepository.update(id, hostelRoom);
  }

  public async delete(id: number): Promise<boolean> {
    return await this.hostelRoomRepository.delete(id);
  }
  
  public async isExist(number: number, id?: number): Promise<boolean>{
    return await this.hostelRoomRepository.isExist(number, id);
  }
}

export default HostelRoomService;
