import { Op, Optional } from "sequelize";
import { RoomType } from "../model/room-type.model";

class RoomTypeRepository {
  private static roomTypeRepository: RoomTypeRepository;

  private constructor() {}

  public static getInstance() {
    if (!this.roomTypeRepository) {
      this.roomTypeRepository = new RoomTypeRepository();
    }
    return this.roomTypeRepository;
  }

  public async getAll(active?: boolean): Promise<RoomType[]> {
    const whereCondition = active !== undefined ? { active } : {}; // Add condition only if 'active' is defined
    const results = await RoomType.findAll({
      where: whereCondition,
      order: [["name", "ASC"]],
    });
    return results.map(
      (roomType: any) => roomType.get() as RoomType
    );
  }

  public async getById(id: number): Promise<RoomType | null> {
    let result = await RoomType.findByPk(id);
    return result?.get() as RoomType;
  }

  public async create(
    roomType: RoomType
  ): Promise<RoomType | null> {
    let result = await RoomType.create(
      roomType as Optional<any, "id">
    );
    return result.get() as RoomType;
  }

  public async update(
    id: number,
    roomType: RoomType
  ): Promise<RoomType | null> {
    const [rowsUpdated] = await RoomType.update(
      {
        name: roomType.name,
        description: roomType.description,
        active: roomType.active,
      },
      { where: { id: id } }
    );

    if (rowsUpdated > 0) {
      const updatedClass = await RoomType.findByPk(id);
      return updatedClass;
    }
    return null;
  }

  public async delete(id: number): Promise<boolean> {
    const roomType = await RoomType.findByPk(id);
    if (roomType) {
      await RoomType.destroy({ where: { id } });
      return true;
    }
    return false;
  }

  public async isExist(name: string, id?: number): Promise<boolean> {
    const shift = await RoomType.findOne({
      where: {
        name,
        ...(id && { id: { [Op.ne]: id } }), // Exclude the current shift by ID
      },
    });
    return !!shift;
  }
}

export default RoomTypeRepository;
