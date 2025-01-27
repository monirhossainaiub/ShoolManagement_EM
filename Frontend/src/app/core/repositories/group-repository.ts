import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { GenericRepository } from '../../shared/generic-repository';

import { API_ENDPOINTS } from '../../constants/api-endpoints';
import { environment } from '../../environment/environment';
import { Group } from '../../features/groups/models/group';
import { map, Observable } from 'rxjs';
import { ApiResponse } from '../../shared/models/api-response';
import { ClassGroupDto, ClassGroupMapper } from '../../features/classes/models/class-group.model';

@Injectable({
  providedIn: 'root',
})
export class GroupRepository extends GenericRepository<Group> {
  constructor(http: HttpClient) {
    super(http, `${environment.baseURL}${API_ENDPOINTS.GROUPS}`);
  }

  // Get entity by ID
  getByCountryId(countryId: number): Observable<Group[]> {
    return this.http
      .get<ApiResponse<Group[]>>(
        `${environment.baseURL}${API_ENDPOINTS.CLASSES}/${countryId}/groups`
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

  getAllClassesWithGroups():  Observable<ClassGroupDto[]>{
      return this.http
      .get<ApiResponse<ClassGroupDto[]>>(
        `${environment.baseURL}${API_ENDPOINTS.CLASSES}-groups`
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

  assignGroupsToClass(classGroupMapper: ClassGroupMapper): Observable<ClassGroupDto[]>{
    return this.http.post<ApiResponse<ClassGroupDto[]>>(`${environment.baseURL}${API_ENDPOINTS.CLASSES}/${classGroupMapper.classId}/groups`, {groupIds: classGroupMapper.groupIds}).pipe(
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
