import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ApiResponse } from './models/api-response';


export class GenericRepository<T> {
  
  constructor(protected http: HttpClient, private apiUrl: string) {}

  // Get all entities
  getAll(): Observable<T[]> {
    return this.http.get<ApiResponse<T[]>>(`${this.apiUrl}`).pipe(
      map(response => {
        if (!response.success) {
          throw new Error(response.errors.join(', ')); // Handle errors appropriately
        }
        return response.data; // Return the data array
      })
    );
  }

    // Get entity by ID
    getById(id: number): Observable<T> {
      return this.http.get<ApiResponse<T>>(`${this.apiUrl}/${id}`).pipe(
        map(response => {
          if (!response.success) {
            throw new Error(response.errors.join(', ')); // Handle errors appropriately
          }
          return response.data; // Return the entity
        })
      );
    }

    // Create a new entity
    create(entity: T): Observable<T> {
      return this.http.post<ApiResponse<T>>(`${this.apiUrl}`, entity).pipe(
        map(response => {
          if (!response.success) {
            throw new Error(response.errors.join(', ')); // Handle errors appropriately
          }
          return response.data; // Return the created entity
        })
      );
    }

  // Update an entity by ID
  update(id: number, entity: T): Observable<T> {
    return this.http.patch<ApiResponse<T>>(`${this.apiUrl}/${id}`, entity).pipe(
      map(response => {
        if (!response.success) {
          throw new Error(response.errors.join(', ')); // Handle errors appropriately
        }
        return response.data; // Return the updated entity
      })
    );
  }

  // Delete an entity by ID
  delete(id: number): Observable<void> {
    return this.http.delete<ApiResponse<void>>(`${this.apiUrl}/${id}`).pipe(
      map(response => {
        if (!response.success) {
          throw new Error(response.errors.join(', ')); // Handle errors appropriately
        }
        return; // Nothing to return for delete
      })
    );
  }
  
}
