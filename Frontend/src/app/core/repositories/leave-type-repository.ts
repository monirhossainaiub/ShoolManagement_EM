import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { GenericRepository } from '../../shared/generic-repository';

import { API_ENDPOINTS } from '../../constants/api-endpoints';
import { environment } from '../../environment/environment';
import { map, Observable } from 'rxjs';
import { ApiResponse } from '../../shared/models/api-response';
import { LeaveTypes } from '../../features/leave-types/models/leave-types.model';

@Injectable({
  providedIn: 'root',
})
export class LeaveTypesRepository extends GenericRepository<LeaveTypes> {
  constructor(http: HttpClient) {
    super(http, `${environment.baseURL}${API_ENDPOINTS.LEAVETYPES}`);
  }

  getLeaveTypessByActive(active: boolean): Observable<any> {
    const url = `${environment.baseURL}${API_ENDPOINTS.LEAVETYPES}?active=${active}`; // Add query parameter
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
