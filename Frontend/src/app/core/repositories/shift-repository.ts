import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { GenericRepository } from '../../shared/generic-repository';

import { API_ENDPOINTS } from '../../constants/api-endpoints';
import { environment } from '../../environment/environment';
import { map, Observable } from 'rxjs';
import { ApiResponse } from '../../shared/models/api-response';
import { Shift } from '../../features/shifts/models/shift.model';
import { ClassShiftDto, ClassShiftMapper } from '../../features/classes/models/class-shift.model';

@Injectable({
  providedIn: 'root',
})
export class ShiftRepository extends GenericRepository<Shift> {
  constructor(http: HttpClient) {
    super(http, `${environment.baseURL}${API_ENDPOINTS.SHIFTS}`);
  }

  // Get entity by ID
  getByCountryId(countryId: number): Observable<Shift[]> {
    return this.http
      .get<ApiResponse<Shift[]>>(
        `${environment.baseURL}${API_ENDPOINTS.CLASSES}/${countryId}/shifts`
      )
      .pipe(
        map((response) => {
          if (!response.success) {
            throw new Error(response.errors.join(', ')); // Handle errors appropriately
          }
          return response.data; // Return the entity
        })
      );
  }

  getAllClassesWithShifts():  Observable<ClassShiftDto[]>{
      return this.http
      .get<ApiResponse<ClassShiftDto[]>>(
        `${environment.baseURL}${API_ENDPOINTS.CLASSES}-shifts`
      )
      .pipe(
        map((response) => {
          if (!response.success) {
            throw new Error(response.errors.join(', ')); // Handle errors appropriately
          }
          return response.data; // Return the entity
        })
      );
  }

  assignShiftsToClass(classShiftMapper: ClassShiftMapper): Observable<ClassShiftDto[]>{
    return this.http.post<ApiResponse<ClassShiftDto[]>>(`${environment.baseURL}${API_ENDPOINTS.CLASSES}/${classShiftMapper.classId}/shifts`, {shiftIds: classShiftMapper.shiftIds}).pipe(
      map(response => {
        if (!response.success) {
          throw new Error(response.errors.join(', ')); // Handle errors appropriately
        }
        return response.data; // Return the created entity
      })
    );
  }

    
  // Additional methods for products can be added here
}
