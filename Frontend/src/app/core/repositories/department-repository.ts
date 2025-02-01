import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { GenericRepository } from '../../shared/generic-repository';

import { API_ENDPOINTS } from '../../constants/api-endpoints';
import { environment } from '../../environment/environment';
import { map, Observable } from 'rxjs';
import { ApiResponse } from '../../shared/models/api-response';
import { Department } from '../../features/departments/models/departments.model';

@Injectable({
  providedIn: 'root',
})
export class DepartmentRepository extends GenericRepository<Department> {
  constructor(http: HttpClient) {
    super(http, `${environment.baseURL}${API_ENDPOINTS.DEPARTMENTS}`);
  }

  getDepartmentsByActive(active: boolean): Observable<any> {
    const url = `${environment.baseURL}${API_ENDPOINTS.DEPARTMENTS}?active=${active}`; // Add query parameter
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
