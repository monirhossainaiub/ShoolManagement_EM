import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HostelRepository } from '../repositories/hostel-repository';
import { Hostel } from '../../features/hostels/models/hostels.model';

@Injectable({
  providedIn: 'root'
})
export class HostelService {
  constructor(private hostelRepository: HostelRepository) {}

  getAll(): Observable<Hostel[]> {
    return this.hostelRepository.getAll();
  }

  getById(id: number): Observable<Hostel> {
    return this.hostelRepository.getById(id);
  }

  add(hostel: Hostel): Observable<Hostel> {
    return this.hostelRepository.create(hostel);
  }

  update(id: number, hostel: Hostel): Observable<Hostel> {
    return this.hostelRepository.update(id, hostel);
  }

  delete(id: number): Observable<void> {
    return this.hostelRepository.delete(id);
  }
  
  // Additional business logic related to categories can be added here
}

