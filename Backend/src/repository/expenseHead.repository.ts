import { Op, Optional } from "sequelize";
import { ExpenseHead } from "../model/expenseHead.model";

class ExpenseHeadRepository {
  private static expenseHeadRepository: ExpenseHeadRepository;

  private constructor() {}

  public static getInstance() {
    if (!this.expenseHeadRepository) {
      this.expenseHeadRepository = new ExpenseHeadRepository();
    }
    return this.expenseHeadRepository;
  }

  public async getAll(active?: boolean): Promise<ExpenseHead[]> {
    const whereCondition = active !== undefined ? { active } : {}; // Add condition only if 'active' is defined
    const results = await ExpenseHead.findAll({
      where: whereCondition,
      order: [["name", "ASC"]],
    });
    return results.map(
      (expenseHead: any) => expenseHead.get() as ExpenseHead
    );
  }

  public async getById(id: number): Promise<ExpenseHead | null> {
    let result = await ExpenseHead.findByPk(id);
    return result?.get() as ExpenseHead;
  }

  public async create(
    expenseHead: ExpenseHead
  ): Promise<ExpenseHead | null> {
    let result = await ExpenseHead.create(
      expenseHead as Optional<any, "id">
    );
    return result.get() as ExpenseHead;
  }

  public async update(
    id: number,
    expenseHead: ExpenseHead
  ): Promise<ExpenseHead | null> {
    const [rowsUpdated] = await ExpenseHead.update(
      {
        name: expenseHead.name,
        description: expenseHead.description,
        active: expenseHead.active,
      },
      { where: { id: id } }
    );

    if (rowsUpdated > 0) {
      const updatedClass = await ExpenseHead.findByPk(id);
      return updatedClass;
    }
    return null;
  }

  public async delete(id: number): Promise<boolean> {
    const expenseHead = await ExpenseHead.findByPk(id);
    if (expenseHead) {
      await ExpenseHead.destroy({ where: { id } });
      return true;
    }
    return false;
  }

  public async isExist(name: string, id?: number): Promise<boolean> {
    const shift = await ExpenseHead.findOne({
      where: {
        name,
        ...(id && { id: { [Op.ne]: id } }), // Exclude the current shift by ID
      },
    });
    return !!shift;
  }
}

export default ExpenseHeadRepository;
