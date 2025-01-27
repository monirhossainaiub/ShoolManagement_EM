import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ClassRepository } from '../repositories/class-repository';
import { Classm } from '../../features/classes/models/class';

@Injectable({
  providedIn: 'root'
})
export class ClassService {
  constructor(private classRepository: ClassRepository) {}

  getAll(): Observable<Classm[]> {
    return this.classRepository.getAll();
  }

  getById(id: number): Observable<Classm> {
    return this.classRepository.getById(id);
  }

  add(group: Classm): Observable<Classm> {
    return this.classRepository.create(group);
  }

  update(id: number, group: Classm): Observable<Classm> {
    return this.classRepository.update(id, group);
  }

  delete(id: number): Observable<void> {
    return this.classRepository.delete(id);
  }

  // Additional business logic related to categories can be added here
}
