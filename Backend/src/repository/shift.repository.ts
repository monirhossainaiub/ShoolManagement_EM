import { Optional } from "sequelize";
import { Shift } from "../model/shift.model";
import { Op } from 'sequelize';

class ShiftRepository {
  private static shiftRepository: ShiftRepository;

  private constructor() {}

  public static getInstance() {
    if (!this.shiftRepository) {
      this.shiftRepository = new ShiftRepository();
    }
    return this.shiftRepository;
  }

  public async getAll(active?: boolean): Promise<Shift[]> {
    const whereCondition = active !== undefined ? { active } : {}; // Add condition only if 'active' is defined
    let results = await Shift.findAll({
      where: whereCondition,
      order: [["name", "ASC"]], // Sort by 'name' in ascending order
    });
    return results.map((shift: any) => shift.get() as Shift);
  }

  public async getById(id: number): Promise<Shift | null> {
    let result = await Shift.findByPk(id);
    return result?.get() as Shift;
  }

  public async create(shift: Shift): Promise<Shift | null> {
    let result = await Shift.create(shift as Optional<any, "id">);
    return result.get() as Shift;
  }

  public async update(id: number, shift: Shift): Promise<Shift | null> {
    const [rowsUpdated] = await Shift.update(
      {
        name: shift.name,
        description: shift.description,
        active: shift.active,
      },
      { where: { id: id } }
    );

    if (rowsUpdated > 0) {
      const updatedClass = await Shift.findByPk(id);
      return updatedClass;
    }
    return null;
  }

  public async delete(id: number): Promise<boolean> {
    const shift = await Shift.findByPk(id);
    if (shift) {
      await Shift.destroy({ where: { id } });
      return true;
    }
    return false;
  }

public async isExist(name: string, id?: number): Promise<boolean> {
  const shift = await Shift.findOne({
    where: {
      name,
      ...(id && { id: { [Op.ne]: id } }) // Exclude the current shift by ID
    }
  });
  return !!shift;
}

}

export default ShiftRepository;
