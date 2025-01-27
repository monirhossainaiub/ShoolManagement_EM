import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ExpenseRepository } from '../repositories/expense-repository';
import { Expense } from '../../features/expenses/models/expense.model';

@Injectable({
  providedIn: 'root'
})
export class ExpenseService {
  constructor(private expenseRepository: ExpenseRepository) {}

  getAll(): Observable<Expense[]> {
    return this.expenseRepository.getAll();
  }

  getById(id: number): Observable<Expense> {
    return this.expenseRepository.getById(id);
  }

  add(expense: Expense): Observable<Expense> {
    return this.expenseRepository.create(expense);
  }

  update(id: number, expense: Expense): Observable<Expense> {
    return this.expenseRepository.update(id, expense);
  }

  delete(id: number): Observable<void> {
    return this.expenseRepository.delete(id);
  }
  
  // Additional business logic related to categories can be added here
}
