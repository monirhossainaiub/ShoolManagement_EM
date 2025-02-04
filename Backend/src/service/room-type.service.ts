import { RoomType } from "../model/room-type.model";
import RoomTypeRepository from "../repository/room-type.repository";

class RoomTypeService {
  private static roomTypeService: RoomTypeService;
  private roomTypeRepository = RoomTypeRepository.getInstance();

  private constructor() {}

  public static getInstance() {
    if (!this.roomTypeService) {
      this.roomTypeService = new RoomTypeService();
    }
    return this.roomTypeService;
  }

  public async getAll(active?: boolean): Promise<RoomType[]> {
    return await this.roomTypeRepository.getAll(active);
  }

  public async getById(id: number): Promise<RoomType | null> {
    return await this.roomTypeRepository.getById(id);
  }

  public async create(roomType: RoomType): Promise<RoomType | null> {
    return await this.roomTypeRepository.create(roomType);
  }

  public async update(id: number, roomType: RoomType): Promise<RoomType | null> {
    return await this.roomTypeRepository.update(id, roomType);
  }

  public async delete(id: number): Promise<boolean> {
    return await this.roomTypeRepository.delete(id);
  }
  
  public async isExist(name: string, id?: number): Promise<boolean>{
    return await this.roomTypeRepository.isExist(name, id);
  }
}

export default RoomTypeService;
