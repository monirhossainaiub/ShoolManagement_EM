import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { GenericRepository } from '../../shared/generic-repository';

import { API_ENDPOINTS } from '../../constants/api-endpoints';
import { environment } from '../../environment/environment';
import { HostelRoom } from '../../features/hostel-rooms/models/hostel-rooms.model';

@Injectable({
  providedIn: 'root',
})
export class HostelRoomRepository extends GenericRepository<HostelRoom> {
  constructor(http: HttpClient) {
    super(http, `${environment.baseURL}${API_ENDPOINTS.HOSTELROOMS}`);
  }
 
  // Additional methods for products can be added here
}
