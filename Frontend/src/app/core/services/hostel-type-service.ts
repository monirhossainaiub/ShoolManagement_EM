import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HostelTypesRepository } from '../repositories/hostel-type-repository';
import { HostelType } from '../../features/hostel-types/models/hostel-types.model';

@Injectable({
  providedIn: 'root'
})
export class HostelTypesService {
  constructor(private hostelTypesRepository: HostelTypesRepository) {}

  getAll(): Observable<HostelType[]> {
    return this.hostelTypesRepository.getAll();
  }

  getById(id: number): Observable<HostelType> {
    return this.hostelTypesRepository.getById(id);
  }

  add(hostelTypes: HostelType): Observable<HostelType> {
    return this.hostelTypesRepository.create(hostelTypes);
  }

  update(id: number, hostelTypes: HostelType): Observable<HostelType> {
    return this.hostelTypesRepository.update(id, hostelTypes);
  }

  delete(id: number): Observable<void> {
    return this.hostelTypesRepository.delete(id);
  }
  
  getHostelTypessByActive(active: boolean): Observable<any> {
    return this.hostelTypesRepository.getHostelTypessByActive(active);
  }

  // Additional business logic related to categories can be added here
}
