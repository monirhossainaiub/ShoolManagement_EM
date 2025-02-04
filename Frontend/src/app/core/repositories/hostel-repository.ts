import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { GenericRepository } from '../../shared/generic-repository';

import { API_ENDPOINTS } from '../../constants/api-endpoints';
import { environment } from '../../environment/environment';
import { Hostel } from '../../features/hostels/models/hostels.model';

@Injectable({
  providedIn: 'root',
})
export class HostelRepository extends GenericRepository<Hostel> {
  constructor(http: HttpClient) {
    super(http, `${environment.baseURL}${API_ENDPOINTS.HOSTELS}`);
  }
 
  // Additional methods for products can be added here
}
