import { Op, Optional } from "sequelize";
import { Department } from "../model/department.model";

class DepartmentRepository {
  private static departmentRepository: DepartmentRepository;

  private constructor() {}

  public static getInstance() {
    if (!this.departmentRepository) {
      this.departmentRepository = new DepartmentRepository();
    }
    return this.departmentRepository;
  }

  public async getAll(active?: boolean): Promise<Department[]> {
    const whereCondition = active !== undefined ? { active } : {}; // Add condition only if 'active' is defined
    const results = await Department.findAll({
      where: whereCondition,
      order: [["name", "ASC"]],
    });
    return results.map(
      (department: any) => department.get() as Department
    );
  }

  public async getById(id: number): Promise<Department | null> {
    let result = await Department.findByPk(id);
    return result?.get() as Department;
  }

  public async create(
    department: Department
  ): Promise<Department | null> {
    let result = await Department.create(
      department as Optional<any, "id">
    );
    return result.get() as Department;
  }

  public async update(
    id: number,
    department: Department
  ): Promise<Department | null> {
    const [rowsUpdated] = await Department.update(
      {
        name: department.name,
        description: department.description,
        active: department.active,
      },
      { where: { id: id } }
    );

    if (rowsUpdated > 0) {
      const updatedClass = await Department.findByPk(id);
      return updatedClass;
    }
    return null;
  }

  public async delete(id: number): Promise<boolean> {
    const department = await Department.findByPk(id);
    if (department) {
      await Department.destroy({ where: { id } });
      return true;
    }
    return false;
  }

  public async isExist(name: string, id?: number): Promise<boolean> {
    const shift = await Department.findOne({
      where: {
        name,
        ...(id && { id: { [Op.ne]: id } }), // Exclude the current shift by ID
      },
    });
    return !!shift;
  }
}

export default DepartmentRepository;
