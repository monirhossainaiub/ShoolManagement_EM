import { Op, Optional } from "sequelize";
import { Designation } from "../model/designation.model";

class DesignationRepository {
  private static designationRepository: DesignationRepository;

  private constructor() {}

  public static getInstance() {
    if (!this.designationRepository) {
      this.designationRepository = new DesignationRepository();
    }
    return this.designationRepository;
  }

  public async getAll(active?: boolean): Promise<Designation[]> {
    const whereCondition = active !== undefined ? { active } : {}; // Add condition only if 'active' is defined
    const results = await Designation.findAll({
      where: whereCondition,
      order: [["name", "ASC"]],
    });
    return results.map(
      (designation: any) => designation.get() as Designation
    );
  }

  public async getById(id: number): Promise<Designation | null> {
    let result = await Designation.findByPk(id);
    return result?.get() as Designation;
  }

  public async create(
    designation: Designation
  ): Promise<Designation | null> {
    let result = await Designation.create(
      designation as Optional<any, "id">
    );
    return result.get() as Designation;
  }

  public async update(
    id: number,
    designation: Designation
  ): Promise<Designation | null> {
    const [rowsUpdated] = await Designation.update(
      {
        name: designation.name,
        description: designation.description,
        active: designation.active,
      },
      { where: { id: id } }
    );

    if (rowsUpdated > 0) {
      const updatedClass = await Designation.findByPk(id);
      return updatedClass;
    }
    return null;
  }

  public async delete(id: number): Promise<boolean> {
    const designation = await Designation.findByPk(id);
    if (designation) {
      await Designation.destroy({ where: { id } });
      return true;
    }
    return false;
  }

  public async isExist(name: string, id?: number): Promise<boolean> {
    const shift = await Designation.findOne({
      where: {
        name,
        ...(id && { id: { [Op.ne]: id } }), // Exclude the current shift by ID
      },
    });
    return !!shift;
  }
}

export default DesignationRepository;
