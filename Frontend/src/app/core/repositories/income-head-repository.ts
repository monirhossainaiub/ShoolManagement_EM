import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { GenericRepository } from '../../shared/generic-repository';

import { API_ENDPOINTS } from '../../constants/api-endpoints';
import { environment } from '../../environment/environment';
import { IncomeHead } from '../../features/income-heads/models/incomeHead.model';

@Injectable({
  providedIn: 'root',
})
export class IncomeHeadRepository extends GenericRepository<IncomeHead> {
  constructor(http: HttpClient) {
    super(http, `${environment.baseURL}${API_ENDPOINTS.INCOMEHEADS}`);
  }

  // Additional methods for products can be added here
}
