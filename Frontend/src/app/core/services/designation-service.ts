import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { DesignationRepository } from '../repositories/designation-repository';
import { Designation } from '../../features/designations/models/designations.model';

@Injectable({
  providedIn: 'root'
})
export class DesignationService {
  constructor(private designationRepository: DesignationRepository) {}

  getAll(): Observable<Designation[]> {
    return this.designationRepository.getAll();
  }

  getById(id: number): Observable<Designation> {
    return this.designationRepository.getById(id);
  }

  add(designation: Designation): Observable<Designation> {
    return this.designationRepository.create(designation);
  }

  update(id: number, designation: Designation): Observable<Designation> {
    return this.designationRepository.update(id, designation);
  }

  delete(id: number): Observable<void> {
    return this.designationRepository.delete(id);
  }
  
  getDesignationsByActive(active: boolean): Observable<any> {
    return this.designationRepository.getDesignationsByActive(active);
  }

  // Additional business logic related to categories can be added here
}
