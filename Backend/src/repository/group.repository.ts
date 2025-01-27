import { Op, Optional } from "sequelize";
import { Group } from "../model/group.model";
// import Group, { Group } from "../model/group.model";

class GroupRepository {
  private static groupRepository: GroupRepository;

  private constructor() {}

  public static getInstance() {
    if (!this.groupRepository) {
      this.groupRepository = new GroupRepository();
    }
    return this.groupRepository;
  }

  public async getAll(active?: boolean): Promise<Group[]> {
    const whereCondition = active !== undefined ? { active } : {}; // Add condition only if 'active' is defined
    let results = await Group.findAll({
      where: whereCondition,
      order: [["name", "ASC"]],
    });
    return results.map((group: any) => group.get() as Group);
  }

  public async getById(id: number): Promise<Group | null> {
    let result = await Group.findByPk(id);
    return result?.get() as Group;
  }

  public async create(group: Group): Promise<Group | null> {
    let result = await Group.create(group as Optional<any, "id">);
    return result.get() as Group;
  }

  public async update(id: number, group: Group): Promise<Group | null> {
    const [rowsUpdated] = await Group.update(
      { name: group.name, description: group.description },
      { where: { id: id } }
    );

  if (rowsUpdated > 0) {
      const updatedClass = await Group.findByPk(id);
      return updatedClass;
    }
    return null;
  }

  public async delete(id: number): Promise<boolean> {
    const group = await Group.findByPk(id);
    if (group) {
      await Group.destroy({ where: { id } });
      return true;
    }
    return false;
  }

  public async isExist(name: string, id?: number): Promise<boolean> {
    const shift = await Group.findOne({
      where: {
        name,
        ...(id && { id: { [Op.ne]: id } }) // Exclude the current shift by ID
      }
    });
    return !!shift;
  }
  
}

export default GroupRepository;
