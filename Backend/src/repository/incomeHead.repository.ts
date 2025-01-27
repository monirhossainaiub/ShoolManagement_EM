import { Op, Optional } from "sequelize";
import { IncomeHead } from "../model/incomeHead.model";

class IncomeHeadRepository {
  private static incomeHeadRepository: IncomeHeadRepository;

  private constructor() {}

  public static getInstance() {
    if (!this.incomeHeadRepository) {
      this.incomeHeadRepository = new IncomeHeadRepository();
    }
    return this.incomeHeadRepository;
  }

  public async getAll(active?: boolean): Promise<IncomeHead[]> {
    const whereCondition = active !== undefined ? { active } : {}; // Add condition only if 'active' is defined
    const results = await IncomeHead.findAll({
      where: whereCondition,
      order: [["name", "ASC"]],
    });
    return results.map(
      (incomeHead: any) => incomeHead.get() as IncomeHead
    );
  }

  public async getById(id: number): Promise<IncomeHead | null> {
    let result = await IncomeHead.findByPk(id);
    return result?.get() as IncomeHead;
  }

  public async create(
    incomeHead: IncomeHead
  ): Promise<IncomeHead | null> {
    let result = await IncomeHead.create(
      incomeHead as Optional<any, "id">
    );
    return result.get() as IncomeHead;
  }

  public async update(
    id: number,
    incomeHead: IncomeHead
  ): Promise<IncomeHead | null> {
    const [rowsUpdated] = await IncomeHead.update(
      {
        name: incomeHead.name,
        description: incomeHead.description,
        active: incomeHead.active,
      },
      { where: { id: id } }
    );

    if (rowsUpdated > 0) {
      const updatedClass = await IncomeHead.findByPk(id);
      return updatedClass;
    }
    return null;
  }

  public async delete(id: number): Promise<boolean> {
    const incomeHead = await IncomeHead.findByPk(id);
    if (incomeHead) {
      await IncomeHead.destroy({ where: { id } });
      return true;
    }
    return false;
  }

  public async isExist(name: string, id?: number): Promise<boolean> {
    const shift = await IncomeHead.findOne({
      where: {
        name,
        ...(id && { id: { [Op.ne]: id } }), // Exclude the current shift by ID
      },
    });
    return !!shift;
  }
}

export default IncomeHeadRepository;
