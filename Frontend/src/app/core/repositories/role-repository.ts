import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { GenericRepository } from '../../shared/generic-repository';

import { API_ENDPOINTS } from '../../constants/api-endpoints';
import { environment } from '../../environment/environment';
import { map, Observable } from 'rxjs';
import { ApiResponse } from '../../shared/models/api-response';
import { Roles } from '../../roles/models/role.model';

@Injectable({
  providedIn: 'root',
})
export class RolesRepository extends GenericRepository<Roles> {
  constructor(http: HttpClient) {
    super(http, `${environment.baseURL}${API_ENDPOINTS.ROLES}`);
  }

  getRolessByActive(active: boolean): Observable<any> {
    const url = `${environment.baseURL}${API_ENDPOINTS.ROLES}?active=${active}`; // Add query parameter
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
