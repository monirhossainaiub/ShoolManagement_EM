import { Op, Optional } from "sequelize";
import { Section } from "../model/section.model";
// import Section, { Section } from "../model/section.model";

class SectionRepository {
  private static sectionRepository: SectionRepository;

  private constructor() {}

  public static getInstance() {
    if (!this.sectionRepository) {
      this.sectionRepository = new SectionRepository();
    }
    return this.sectionRepository;
  }

  public async getAll(active?: boolean): Promise<Section[]> {
    const whereCondition = active !== undefined ? { active } : {}; // Add condition only if 'active' is defined 
    let results = await Section.findAll({
      where: whereCondition,
      order: [["name", "ASC"]], // Sort by 'name' in ascending order
    });
    return results.map((section: any) => section.get() as Section);
  }

  public async getById(id: number): Promise<Section | null> {
    let result = await Section.findByPk(id);
    return result?.get() as Section;
  }

  public async create(section: Section): Promise<Section | null> {
    let result = await Section.create(section as Optional<any, "id">);
    return result.get() as Section;
  }

  public async update(id: number, section: Section): Promise<Section | null> {
    const [rowsUpdated] = await Section.update(
      {
        name: section.name,
        description: section.description,
        active: section.active,
      },
      { where: { id: id } }
    );

    if (rowsUpdated > 0) {
      const updatedClass = await Section.findByPk(id);
      return updatedClass;
    }
    return null;
  }

  public async delete(id: number): Promise<boolean> {
    const section = await Section.findByPk(id);
    if (section) {
      await Section.destroy({ where: { id } });
      return true;
    }
    return false;
  }

  public async isExist(name: string, id?: number): Promise<boolean> {
    const shift = await Section.findOne({
      where: {
        name,
        ...(id && { id: { [Op.ne]: id } }) // Exclude the current shift by ID
      }
    });
    return !!shift;
  }
}

export default SectionRepository;
