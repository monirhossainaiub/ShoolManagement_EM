import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { RolesRepository } from '../repositories/role-repository';
import { Roles } from '../../roles/models/role.model';

@Injectable({
  providedIn: 'root'
})
export class RolesService {
  constructor(private rolesRepository: RolesRepository) {}

  getAll(): Observable<Roles[]> {
    return this.rolesRepository.getAll();
  }

  getById(id: number): Observable<Roles> {
    return this.rolesRepository.getById(id);
  }

  add(roles: Roles): Observable<Roles> {
    return this.rolesRepository.create(roles);
  }

  update(id: number, roles: Roles): Observable<Roles> {
    return this.rolesRepository.update(id, roles);
  }

  delete(id: number): Observable<void> {
    return this.rolesRepository.delete(id);
  }
  
  getRolessByActive(active: boolean): Observable<any> {
    return this.rolesRepository.getRolessByActive(active);
  }

  // Additional business logic related to categories can be added here
}
