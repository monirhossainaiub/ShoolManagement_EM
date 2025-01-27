import { PaymentMethod } from '../model/paymentMethod.model';
import PaymentMethodRepository from '../repository/paymentMethod.repository';

class PaymentMethodService {
  private static paymentMethodService: PaymentMethodService;
  private paymentMethodRepository = PaymentMethodRepository.getInstance();

  private constructor() {}

  public static getInstance() {
    if (!this.paymentMethodService) {
      this.paymentMethodService = new PaymentMethodService();
    }
    return this.paymentMethodService;
  }

  public async getAll(active?: boolean): Promise<PaymentMethod[]> {
    return await this.paymentMethodRepository.getAll(active);
  }

  public async getById(id: number): Promise<PaymentMethod | null> {
    return await this.paymentMethodRepository.getById(id);
  }

  public async create(paymentMethod: PaymentMethod): Promise<PaymentMethod | null> {
    return await this.paymentMethodRepository.create(paymentMethod);
  }

  public async update(id: number, paymentMethod: PaymentMethod): Promise<PaymentMethod | null> {
    return await this.paymentMethodRepository.update(id, paymentMethod);
  }

  public async delete(id: number): Promise<boolean> {
    return await this.paymentMethodRepository.delete(id);
  }
  
  public async isExist(name: string, id?: number): Promise<boolean>{
    return await this.paymentMethodRepository.isExist(name, id);
  }
}

export default PaymentMethodService;
