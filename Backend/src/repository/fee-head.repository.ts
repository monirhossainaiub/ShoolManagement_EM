import { Op, Optional } from "sequelize";
import { FeeHead } from "../model/fee-head.model";

class FeeHeadRepository {
  private static feeHeadRepository: FeeHeadRepository;

  private constructor() {}

  public static getInstance() {
    if (!this.feeHeadRepository) {
      this.feeHeadRepository = new FeeHeadRepository();
    }
    return this.feeHeadRepository;
  }

  public async getAll(active?: boolean): Promise<FeeHead[]> {
    const whereCondition = active !== undefined ? { active } : {}; // Add condition only if 'active' is defined
    const results = await FeeHead.findAll({
      where: whereCondition,
      order: [["name", "ASC"]],
    });
    return results.map(
      (feeHead: any) => feeHead.get() as FeeHead
    );
  }

  public async getById(id: number): Promise<FeeHead | null> {
    let result = await FeeHead.findByPk(id);
    return result?.get() as FeeHead;
  }

  public async create(
    feeHead: FeeHead
  ): Promise<FeeHead | null> {
    let result = await FeeHead.create(
      feeHead as Optional<any, "id">
    );
    return result.get() as FeeHead;
  }

  public async update(
    id: number,
    feeHead: FeeHead
  ): Promise<FeeHead | null> {
    const [rowsUpdated] = await FeeHead.update(
      {
        name: feeHead.name,
        description: feeHead.description,
        active: feeHead.active,
      },
      { where: { id: id } }
    );

    if (rowsUpdated > 0) {
      const updatedClass = await FeeHead.findByPk(id);
      return updatedClass;
    }
    return null;
  }

  public async delete(id: number): Promise<boolean> {
    const feeHead = await FeeHead.findByPk(id);
    if (feeHead) {
      await FeeHead.destroy({ where: { id } });
      return true;
    }
    return false;
  }

  public async isExist(name: string, id?: number): Promise<boolean> {
    const shift = await FeeHead.findOne({
      where: {
        name,
        ...(id && { id: { [Op.ne]: id } }), // Exclude the current shift by ID
      },
    });
    return !!shift;
  }
}

export default FeeHeadRepository;
