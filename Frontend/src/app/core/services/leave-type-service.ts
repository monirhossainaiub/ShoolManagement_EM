import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { LeaveTypesRepository } from '../repositories/leave-type-repository';
import { LeaveTypes } from '../../features/leave-types/models/leave-types.model';

@Injectable({
  providedIn: 'root'
})
export class LeaveTypesService {
  constructor(private leaveTypesRepository: LeaveTypesRepository) {}

  getAll(): Observable<LeaveTypes[]> {
    return this.leaveTypesRepository.getAll();
  }

  getById(id: number): Observable<LeaveTypes> {
    return this.leaveTypesRepository.getById(id);
  }

  add(leaveTypes: LeaveTypes): Observable<LeaveTypes> {
    return this.leaveTypesRepository.create(leaveTypes);
  }

  update(id: number, leaveTypes: LeaveTypes): Observable<LeaveTypes> {
    return this.leaveTypesRepository.update(id, leaveTypes);
  }

  delete(id: number): Observable<void> {
    return this.leaveTypesRepository.delete(id);
  }
  
  getLeaveTypessByActive(active: boolean): Observable<any> {
    return this.leaveTypesRepository.getLeaveTypessByActive(active);
  }

  // Additional business logic related to categories can be added here
}
