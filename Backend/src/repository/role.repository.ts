import { Op, Optional } from "sequelize";
import { Role } from "../model/role.model";

class RoleRepository {
  private static roleRepository: RoleRepository;

  private constructor() {}

  public static getInstance() {
    if (!this.roleRepository) {
      this.roleRepository = new RoleRepository();
    }
    return this.roleRepository;
  }

  public async getAll(active?: boolean): Promise<Role[]> {
    const whereCondition = active !== undefined ? { active } : {}; // Add condition only if 'active' is defined
    const results = await Role.findAll({
      where: whereCondition,
      order: [["name", "ASC"]],
    });
    return results.map(
      (role: any) => role.get() as Role
    );
  }

  public async getById(id: number): Promise<Role | null> {
    let result = await Role.findByPk(id);
    return result?.get() as Role;
  }

  public async create(
    role: Role
  ): Promise<Role | null> {
    let result = await Role.create(
      role as Optional<any, "id">
    );
    return result.get() as Role;
  }

  public async update(
    id: number,
    role: Role
  ): Promise<Role | null> {
    const [rowsUpdated] = await Role.update(
      {
        name: role.name,
        description: role.description,
        active: role.active,
      },
      { where: { id: id } }
    );

    if (rowsUpdated > 0) {
      const updatedClass = await Role.findByPk(id);
      return updatedClass;
    }
    return null;
  }

  public async delete(id: number): Promise<boolean> {
    const role = await Role.findByPk(id);
    if (role) {
      await Role.destroy({ where: { id } });
      return true;
    }
    return false;
  }

  public async isExist(name: string, id?: number): Promise<boolean> {
    const shift = await Role.findOne({
      where: {
        name,
        ...(id && { id: { [Op.ne]: id } }), // Exclude the current shift by ID
      },
    });
    return !!shift;
  }
}

export default RoleRepository;
