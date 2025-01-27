import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ClassShiftDto, ClassShiftMapper } from '../../features/classes/models/class-shift.model';
import { Shift } from '../../features/shifts/models/shift.model';
import { ShiftRepository } from '../repositories/shift-repository';

@Injectable({
  providedIn: 'root'
})
export class ShiftService {
  constructor(private shiftRepository: ShiftRepository) {}

  getAll(): Observable<Shift[]> {
    return this.shiftRepository.getAll();
  }

  getById(id: number): Observable<Shift> {
    return this.shiftRepository.getById(id);
  }

  add(shift: Shift): Observable<Shift> {
    return this.shiftRepository.create(shift);
  }

  update(id: number, shift: Shift): Observable<Shift> {
    return this.shiftRepository.update(id, shift);
  }

  delete(id: number): Observable<void> {
    return this.shiftRepository.delete(id);
  }

  getByCountryId(countryId: number):  Observable<Shift[]>{
    return this.shiftRepository.getByCountryId(countryId);
  }

  getAllClassesWithShifts():  Observable<ClassShiftDto[]>{
    return this.shiftRepository.getAllClassesWithShifts();
  }

  assignShiftsToClass(classShiftMapper: ClassShiftMapper): Observable<ClassShiftDto[]>{
    return this.shiftRepository.assignShiftsToClass(classShiftMapper);
  }
  
  // Additional business logic related to categories can be added here
}
