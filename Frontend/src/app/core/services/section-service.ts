import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ClassSectionDto, ClassSectionMapper } from '../../features/classes/models/class-section.model';
import { Section } from '../../features/sections/models/section.model';
import { SectionRepository } from '../repositories/section-repository';

@Injectable({
  providedIn: 'root'
})
export class SectionService {
  constructor(private sectionRepository: SectionRepository) {}

  getAll(): Observable<Section[]> {
    return this.sectionRepository.getAll();
  }

  getById(id: number): Observable<Section> {
    return this.sectionRepository.getById(id);
  }

  add(section: Section): Observable<Section> {
    return this.sectionRepository.create(section);
  }

  update(id: number, section: Section): Observable<Section> {
    return this.sectionRepository.update(id, section);
  }

  delete(id: number): Observable<void> {
    return this.sectionRepository.delete(id);
  }

  getByCountryId(countryId: number):  Observable<Section[]>{
    return this.sectionRepository.getByCountryId(countryId);
  }

  getAllClassesWithSections():  Observable<ClassSectionDto[]>{
    return this.sectionRepository.getAllClassesWithSections();
  }

  assignSectionsToClass(classSectionMapper: ClassSectionMapper): Observable<ClassSectionDto[]>{
    return this.sectionRepository.assignSectionsToClass(classSectionMapper);
  }
  
  // Additional business logic related to categories can be added here
}
