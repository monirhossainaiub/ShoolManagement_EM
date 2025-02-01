import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { DepartmentRepository } from '../repositories/department-repository';
import { Department } from '../../features/departments/models/departments.model';

@Injectable({
  providedIn: 'root'
})
export class DepartmentService {
  constructor(private departmentRepository: DepartmentRepository) {}

  getAll(): Observable<Department[]> {
    return this.departmentRepository.getAll();
  }

  getById(id: number): Observable<Department> {
    return this.departmentRepository.getById(id);
  }

  add(department: Department): Observable<Department> {
    return this.departmentRepository.create(department);
  }

  update(id: number, department: Department): Observable<Department> {
    return this.departmentRepository.update(id, department);
  }

  delete(id: number): Observable<void> {
    return this.departmentRepository.delete(id);
  }
  
  getDepartmentsByActive(active: boolean): Observable<any> {
    return this.departmentRepository.getDepartmentsByActive(active);
  }

  // Additional business logic related to categories can be added here
}
