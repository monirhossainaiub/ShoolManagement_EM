import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { PaymentMethodRepository } from '../repositories/paymentMethod-repository';
import { PaymentMethod } from '../../features/payment-methods/models/paymentMethods.model';

@Injectable({
  providedIn: 'root'
})
export class PaymentMethodService {
  constructor(private paymentMethodRepository: PaymentMethodRepository) {}

  getAll(): Observable<PaymentMethod[]> {
    return this.paymentMethodRepository.getAll();
  }

  getById(id: number): Observable<PaymentMethod> {
    return this.paymentMethodRepository.getById(id);
  }

  add(paymentMethod: PaymentMethod): Observable<PaymentMethod> {
    return this.paymentMethodRepository.create(paymentMethod);
  }

  update(id: number, paymentMethod: PaymentMethod): Observable<PaymentMethod> {
    return this.paymentMethodRepository.update(id, paymentMethod);
  }

  delete(id: number): Observable<void> {
    return this.paymentMethodRepository.delete(id);
  }
  
  getPaymentMethodsByActive(active: boolean): Observable<any> {
    return this.paymentMethodRepository.getPaymentMethodsByActive(active);
  }

  // Additional business logic related to categories can be added here
}
