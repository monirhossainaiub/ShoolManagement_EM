import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Group } from '../../features/groups/models/group';
import { GroupRepository } from '../repositories/group-repository';
import { ClassGroupDto, ClassGroupMapper } from '../../features/classes/models/class-group.model';

@Injectable({
  providedIn: 'root'
})
export class GroupService {
  constructor(private groupRepository: GroupRepository) {}

  getAll(): Observable<Group[]> {
    return this.groupRepository.getAll();
  }

  getById(id: number): Observable<Group> {
    return this.groupRepository.getById(id);
  }

  add(group: Group): Observable<Group> {
    return this.groupRepository.create(group);
  }

  update(id: number, group: Group): Observable<Group> {
    return this.groupRepository.update(id, group);
  }

  delete(id: number): Observable<void> {
    return this.groupRepository.delete(id);
  }

  getByCountryId(countryId: number):  Observable<Group[]>{
    return this.groupRepository.getByCountryId(countryId);
  }

  getAllClassesWithGroups():  Observable<ClassGroupDto[]>{
    return this.groupRepository.getAllClassesWithGroups();
  }

  assignGroupsToClass(classGroupMapper: ClassGroupMapper): Observable<ClassGroupDto[]>{
    return this.groupRepository.assignGroupsToClass(classGroupMapper);
  }
  
  // Additional business logic related to categories can be added here
}
