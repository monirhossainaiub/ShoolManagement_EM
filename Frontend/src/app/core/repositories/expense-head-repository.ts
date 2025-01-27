import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { GenericRepository } from '../../shared/generic-repository';

import { API_ENDPOINTS } from '../../constants/api-endpoints';
import { environment } from '../../environment/environment';
import { ExpenseHead } from '../../features/expense-heads/models/expense-head.model';
import { map, Observable } from 'rxjs';
import { ApiResponse } from '../../shared/models/api-response';

@Injectable({
  providedIn: 'root',
})
export class ExpenseHeadRepository extends GenericRepository<ExpenseHead> {
  constructor(http: HttpClient) {
    super(http, `${environment.baseURL}${API_ENDPOINTS.EXPENSEHEADS}`);
  }

  getExpenseHeadsByActive(active: boolean): Observable<any> {
      const url = `${environment.baseURL}${API_ENDPOINTS.EXPENSEHEADS}?active=${active}`; // Add query parameter
      return this.http.get<ApiResponse<any>>(url).pipe(
        map(response => {
          if (!response.success) {
            throw new Error(response.errors.join(', ')); // Handle errors appropriately
          }
          return response.data; // Return the data array
        })
      );
    }

  // Additional methods for products can be added here
}
