import { Op, Optional } from "sequelize";
import { HostelType } from "../model/hostel-type.model";

class HostelTypeRepository {
  private static hostelTypeRepository: HostelTypeRepository;

  private constructor() {}

  public static getInstance() {
    if (!this.hostelTypeRepository) {
      this.hostelTypeRepository = new HostelTypeRepository();
    }
    return this.hostelTypeRepository;
  }

  public async getAll(active?: boolean): Promise<HostelType[]> {
    const whereCondition = active !== undefined ? { active } : {}; // Add condition only if 'active' is defined
    const results = await HostelType.findAll({
      where: whereCondition,
      order: [["name", "ASC"]],
    });
    return results.map(
      (hostelType: any) => hostelType.get() as HostelType
    );
  }

  public async getById(id: number): Promise<HostelType | null> {
    let result = await HostelType.findByPk(id);
    return result?.get() as HostelType;
  }

  public async create(
    hostelType: HostelType
  ): Promise<HostelType | null> {
    let result = await HostelType.create(
      hostelType as Optional<any, "id">
    );
    return result.get() as HostelType;
  }

  public async update(
    id: number,
    hostelType: HostelType
  ): Promise<HostelType | null> {
    const [rowsUpdated] = await HostelType.update(
      {
        name: hostelType.name,
        description: hostelType.description,
        active: hostelType.active,
      },
      { where: { id: id } }
    );

    if (rowsUpdated > 0) {
      const updatedClass = await HostelType.findByPk(id);
      return updatedClass;
    }
    return null;
  }

  public async delete(id: number): Promise<boolean> {
    const hostelType = await HostelType.findByPk(id);
    if (hostelType) {
      await HostelType.destroy({ where: { id } });
      return true;
    }
    return false;
  }

  public async isExist(name: string, id?: number): Promise<boolean> {
    const shift = await HostelType.findOne({
      where: {
        name,
        ...(id && { id: { [Op.ne]: id } }), // Exclude the current shift by ID
      },
    });
    return !!shift;
  }
}

export default HostelTypeRepository;
