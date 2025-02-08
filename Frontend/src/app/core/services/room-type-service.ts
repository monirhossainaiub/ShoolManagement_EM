import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { RoomTypeRepository } from '../repositories/room-type-repository';
import { RoomType } from '../../features/room-types/models/room-types.model';

@Injectable({
  providedIn: 'root'
})
export class RoomTypeService {
  constructor(private roomTypeRepository: RoomTypeRepository) {}

  getAll(): Observable<RoomType[]> {
    return this.roomTypeRepository.getAll();
  }

  getById(id: number): Observable<RoomType> {
    return this.roomTypeRepository.getById(id);
  }

  add(roomType: RoomType): Observable<RoomType> {
    return this.roomTypeRepository.create(roomType);
  }

  update(id: number, roomType: RoomType): Observable<RoomType> {
    return this.roomTypeRepository.update(id, roomType);
  }

  delete(id: number): Observable<void> {
    return this.roomTypeRepository.delete(id);
  }
  
  getRoomTypesByActive(active: boolean): Observable<any> {
    return this.roomTypeRepository.getRoomTypesByActive(active);
  }

  // Additional business logic related to categories can be added here
}
