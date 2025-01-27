import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ExpenseHeadRepository } from '../repositories/expense-head-repository';
import { ExpenseHead } from '../../features/expense-heads/models/expense-head.model';

@Injectable({
  providedIn: 'root'
})
export class ExpenseHeadService {
  constructor(private expenseHeadRepository: ExpenseHeadRepository) {}

  getAll(): Observable<ExpenseHead[]> {
    return this.expenseHeadRepository.getAll();
  }

  getById(id: number): Observable<ExpenseHead> {
    return this.expenseHeadRepository.getById(id);
  }

  add(expenseHead: ExpenseHead): Observable<ExpenseHead> {
    return this.expenseHeadRepository.create(expenseHead);
  }

  update(id: number, expenseHead: ExpenseHead): Observable<ExpenseHead> {
    return this.expenseHeadRepository.update(id, expenseHead);
  }

  delete(id: number): Observable<void> {
    return this.expenseHeadRepository.delete(id);
  }
  
  getExpenseHeadsByActive(active: boolean): Observable<any> {
    return this.expenseHeadRepository.getExpenseHeadsByActive(active);
  }

  // Additional business logic related to categories can be added here
}
