import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { GenericRepository } from '../../shared/generic-repository';

import { API_ENDPOINTS } from '../../constants/api-endpoints';
import { environment } from '../../environment/environment';
import { map, Observable } from 'rxjs';
import { ApiResponse } from '../../shared/models/api-response';
import { Expense } from '../../features/expenses/models/expense.model';

@Injectable({
  providedIn: 'root',
})
export class ExpenseRepository extends GenericRepository<Expense> {
  constructor(http: HttpClient) {
    super(http, `${environment.baseURL}${API_ENDPOINTS.EXPENES}`);
  }
 
  // Additional methods for products can be added here
}
