import { Op, Optional } from "sequelize";
import { LeaveType } from "../model/leave-type.model";

class LeaveTypeRepository {
  private static leaveTypeRepository: LeaveTypeRepository;

  private constructor() {}

  public static getInstance() {
    if (!this.leaveTypeRepository) {
      this.leaveTypeRepository = new LeaveTypeRepository();
    }
    return this.leaveTypeRepository;
  }

  public async getAll(active?: boolean): Promise<LeaveType[]> {
    const whereCondition = active !== undefined ? { active } : {}; // Add condition only if 'active' is defined
    const results = await LeaveType.findAll({
      where: whereCondition,
      order: [["name", "ASC"]],
    });
    return results.map(
      (leaveType: any) => leaveType.get() as LeaveType
    );
  }

  public async getById(id: number): Promise<LeaveType | null> {
    let result = await LeaveType.findByPk(id);
    return result?.get() as LeaveType;
  }

  public async create(
    leaveType: LeaveType
  ): Promise<LeaveType | null> {
    let result = await LeaveType.create(
      leaveType as Optional<any, "id">
    );
    return result.get() as LeaveType;
  }

  public async update(
    id: number,
    leaveType: LeaveType
  ): Promise<LeaveType | null> {
    const [rowsUpdated] = await LeaveType.update(
      {
        name: leaveType.name,
        description: leaveType.description,
        active: leaveType.active,
      },
      { where: { id: id } }
    );

    if (rowsUpdated > 0) {
      const updatedClass = await LeaveType.findByPk(id);
      return updatedClass;
    }
    return null;
  }

  public async delete(id: number): Promise<boolean> {
    const leaveType = await LeaveType.findByPk(id);
    if (leaveType) {
      await LeaveType.destroy({ where: { id } });
      return true;
    }
    return false;
  }

  public async isExist(name: string, id?: number): Promise<boolean> {
    const shift = await LeaveType.findOne({
      where: {
        name,
        ...(id && { id: { [Op.ne]: id } }), // Exclude the current shift by ID
      },
    });
    return !!shift;
  }
}

export default LeaveTypeRepository;
