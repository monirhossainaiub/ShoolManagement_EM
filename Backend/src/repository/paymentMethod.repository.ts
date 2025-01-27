import { Op, Optional } from "sequelize";
import { PaymentMethod } from "../model/paymentMethod.model";

class PaymentMethodRepository {
  private static paymentMethodRepository: PaymentMethodRepository;

  private constructor() {}

  public static getInstance() {
    if (!this.paymentMethodRepository) {
      this.paymentMethodRepository = new PaymentMethodRepository();
    }
    return this.paymentMethodRepository;
  }

  public async getAll(active?: boolean): Promise<PaymentMethod[]> {
    const whereCondition = active !== undefined ? { active } : {}; // Add condition only if 'active' is defined
    const results = await PaymentMethod.findAll({
      where: whereCondition,
      order: [["name", "ASC"]],
    });
    return results.map(
      (paymentMethod: any) => paymentMethod.get() as PaymentMethod
    );
  }

  public async getById(id: number): Promise<PaymentMethod | null> {
    let result = await PaymentMethod.findByPk(id);
    return result?.get() as PaymentMethod;
  }

  public async create(
    paymentMethod: PaymentMethod
  ): Promise<PaymentMethod | null> {
    let result = await PaymentMethod.create(
      paymentMethod as Optional<any, "id">
    );
    return result.get() as PaymentMethod;
  }

  public async update(
    id: number,
    paymentMethod: PaymentMethod
  ): Promise<PaymentMethod | null> {
    const [rowsUpdated] = await PaymentMethod.update(
      {
        name: paymentMethod.name,
        description: paymentMethod.description,
        active: paymentMethod.active,
      },
      { where: { id: id } }
    );

    if (rowsUpdated > 0) {
      const updatedClass = await PaymentMethod.findByPk(id);
      return updatedClass;
    }
    return null;
  }

  public async delete(id: number): Promise<boolean> {
    const paymentMethod = await PaymentMethod.findByPk(id);
    if (paymentMethod) {
      await PaymentMethod.destroy({ where: { id } });
      return true;
    }
    return false;
  }

  public async isExist(name: string, id?: number): Promise<boolean> {
    const shift = await PaymentMethod.findOne({
      where: {
        name,
        ...(id && { id: { [Op.ne]: id } }), // Exclude the current shift by ID
      },
    });
    return !!shift;
  }
}

export default PaymentMethodRepository;
