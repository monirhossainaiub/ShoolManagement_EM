import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { GenericRepository } from '../../shared/generic-repository';

import { API_ENDPOINTS } from '../../constants/api-endpoints';
import { environment } from '../../environment/environment';
import { map, Observable } from 'rxjs';
import { ApiResponse } from '../../shared/models/api-response';
import { Section } from '../../features/sections/models/section.model';
import { ClassSectionDto, ClassSectionMapper } from '../../features/classes/models/class-section.model';

@Injectable({
  providedIn: 'root',
})
export class SectionRepository extends GenericRepository<Section> {
  constructor(http: HttpClient) {
    super(http, `${environment.baseURL}${API_ENDPOINTS.SECTIONS}`);
  }

  // Get entity by ID
  getByCountryId(countryId: number): Observable<Section[]> {
    return this.http
      .get<ApiResponse<Section[]>>(
        `${environment.baseURL}${API_ENDPOINTS.CLASSES}/${countryId}/sections`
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

  getAllClassesWithSections():  Observable<ClassSectionDto[]>{
      return this.http
      .get<ApiResponse<ClassSectionDto[]>>(
        `${environment.baseURL}${API_ENDPOINTS.CLASSES}-sections`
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

  assignSectionsToClass(classSectionMapper: ClassSectionMapper): Observable<ClassSectionDto[]>{
    return this.http.post<ApiResponse<ClassSectionDto[]>>(`${environment.baseURL}${API_ENDPOINTS.CLASSES}/${classSectionMapper.classId}/sections`, {sectionIds: classSectionMapper.sectionIds}).pipe(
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
