import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HostelRoomRepository } from '../repositories/hostel-room-repository';
import { HostelRoom } from '../../features/hostel-rooms/models/hostel-rooms.model';

@Injectable({
  providedIn: 'root'
})
export class HostelRoomService {
  constructor(private hostelRoomRepository: HostelRoomRepository) {}

  getAll(): Observable<HostelRoom[]> {
    return this.hostelRoomRepository.getAll();
  }

  getById(id: number): Observable<HostelRoom> {
    return this.hostelRoomRepository.getById(id);
  }

  add(hostelRoom: HostelRoom): Observable<HostelRoom> {
    return this.hostelRoomRepository.create(hostelRoom);
  }

  update(id: number, hostelRoom: HostelRoom): Observable<HostelRoom> {
    return this.hostelRoomRepository.update(id, hostelRoom);
  }

  delete(id: number): Observable<void> {
    return this.hostelRoomRepository.delete(id);
  }
  
  // Additional business logic related to categories can be added here
}

