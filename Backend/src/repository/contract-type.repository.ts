import { Op, Optional } from "sequelize";
import { ContractType } from "../model/contract-type.model";

class ContractTypeRepository {
  private static contractTypeRepository: ContractTypeRepository;

  private constructor() {}

  public static getInstance() {
    if (!this.contractTypeRepository) {
      this.contractTypeRepository = new ContractTypeRepository();
    }
    return this.contractTypeRepository;
  }

  public async getAll(active?: boolean): Promise<ContractType[]> {
    const whereCondition = active !== undefined ? { active } : {}; // Add condition only if 'active' is defined
    const results = await ContractType.findAll({
      where: whereCondition,
      order: [["name", "ASC"]],
    });
    return results.map(
      (contractType: any) => contractType.get() as ContractType
    );
  }

  public async getById(id: number): Promise<ContractType | null> {
    let result = await ContractType.findByPk(id);
    return result?.get() as ContractType;
  }

  public async create(
    contractType: ContractType
  ): Promise<ContractType | null> {
    let result = await ContractType.create(
      contractType as Optional<any, "id">
    );
    return result.get() as ContractType;
  }

  public async update(
    id: number,
    contractType: ContractType
  ): Promise<ContractType | null> {
    const [rowsUpdated] = await ContractType.update(
      {
        name: contractType.name,
        description: contractType.description,
        active: contractType.active,
      },
      { where: { id: id } }
    );

    if (rowsUpdated > 0) {
      const updatedClass = await ContractType.findByPk(id);
      return updatedClass;
    }
    return null;
  }

  public async delete(id: number): Promise<boolean> {
    const contractType = await ContractType.findByPk(id);
    if (contractType) {
      await ContractType.destroy({ where: { id } });
      return true;
    }
    return false;
  }

  public async isExist(name: string, id?: number): Promise<boolean> {
    const shift = await ContractType.findOne({
      where: {
        name,
        ...(id && { id: { [Op.ne]: id } }), // Exclude the current shift by ID
      },
    });
    return !!shift;
  }
}

export default ContractTypeRepository;
