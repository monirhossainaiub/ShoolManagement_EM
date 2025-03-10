import { Op, Optional } from "sequelize";
import { Guardian } from "../model/guardian.model";

class GuardianRepository {
  private static guardianRepository: GuardianRepository;

  private constructor() {}

  public static getInstance() {
    if (!this.guardianRepository) {
      this.guardianRepository = new GuardianRepository();
    }
    return this.guardianRepository;
  }

  public async getAll(): Promise<Guardian[]> {
    const results = await Guardian.findAll({
      order: [["firstName", "ASC"]],
    });
    return results.map((guardian: any) => guardian.get() as Guardian);
  }

  public async getById(id: number): Promise<Guardian | null> {
    const result = await Guardian.findByPk(id);
    return result?.get() as Guardian;
  }

  async create(guardian: Partial<Guardian>, transaction?: any): Promise<Guardian> {
    const result = await Guardian.create(guardian as Optional<any, "id">, { transaction });
    return result.get() as Guardian;
  }

  public async update(id: number, guardian: Guardian): Promise<Guardian | null> {
    const [rowsUpdated] = await Guardian.update(
      {
        firstName: guardian.firstName,
        lastName: guardian.lastName,
        email: guardian.email,
        phone: guardian.phone,
        relation: guardian.relation,
        address: guardian.address,
        description: guardian.description
      },
      { where: { id } }
    );

    if (rowsUpdated > 0) {
      const updatedGuardian = await Guardian.findByPk(id);
      return updatedGuardian;
    }
    return null;
  }

  public async delete(id: number, transaction?: any): Promise<boolean> {
    const guardian = await Guardian.findByPk(id);
    if (guardian) {
      await Guardian.destroy({ where: { id } });
      return true;
    }
    return false;
  }

  public async isExist(firstName: string, lastName: string, phone: string, id?: number): Promise<boolean> {
    const guardian = await Guardian.findOne({
      where: {
        [Op.and]: [
          { firstName },
          { lastName },
          { phone },
          ...(id ? [{ id: { [Op.ne]: id } }] : [])
        ]
      },
    });
    return !!guardian;
  }
}

export default GuardianRepository;