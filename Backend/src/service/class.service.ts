import { ClassGroupMappedResponseDto } from '../model/class-group.model';
import { ClassSectionMappedResponseDto } from '../model/class-section.model';
import { ClassShiftMappedResponseDto } from '../model/class-shift.model';
import { Class } from '../model/class.model';
import { Group } from '../model/group.model';
import { Section } from '../model/section.model';
import { Shift } from '../model/shift.model';
import ClassRepository from '../repository/class.repository';
// import Class, { Class } from '../model/class.model';

class ClassService {
  private static classService: ClassService;
  private classRepository = ClassRepository.getInstance();

  private constructor() {}

  public static getInstance() {
    if (!this.classService) {
      this.classService = new ClassService();
    }
    return this.classService;
  }

  public async getAll(active?: boolean): Promise<Class[]> {
    return await this.classRepository.getAll(active);
  }

  public async getById(id: number): Promise<Class | null> {
    return await this.classRepository.getById(id);
  }

  public async create(classm: any): Promise<Class | null> {
    return await this.classRepository.create(classm);
  }

  public async update(id: number, classm: Class): Promise<Class | null> {
    return await this.classRepository.update(id, classm);
  }

  public async delete(id: number): Promise<boolean> {
    return await this.classRepository.delete(id);
  }

  public async isExist(id: number| null, name: string): Promise<boolean>{
    return await this.classRepository.isExist(id, name);
  }

  //class group
  public async assignOrRemoveGroupsToClass(
    classId: number,
    groupIds: number[]
  ): Promise<boolean>{
    return await this.classRepository.assignOrRemoveGroupsToClass(classId, groupIds);
  }

  public async retrieveAssignedGroupsToClassAsync(classId: number): Promise<Group[]>{
    return await this.classRepository.retrieveAssignedGroupsToClassAsync(classId);
  }
  
  public async getAssignedClassGroups(): Promise<ClassGroupMappedResponseDto[]>{
    return await this.classRepository.getAssignedClassGroups();
  }

  //class section
  public async assignOrRemoveSectionsToClass(
    classId: number,
    sectionIds: number[]
  ): Promise<boolean>{
    return await this.classRepository.assignOrRemoveSectionsToClass(classId, sectionIds);
  }

  public async retrieveAssignedSectionsToClassAsync(classId: number): Promise<Section[]>{
    return await this.classRepository.retrieveAssignedSectionsToClassAsync(classId);
  }
  
  public async getAssignedClassSections(): Promise<ClassSectionMappedResponseDto[]>{
    return await this.classRepository.getAssignedClassSections();
  }

   //class shift
   public async assignOrRemoveShiftsToClass(
    classId: number,
    shiftIds: number[]
  ): Promise<boolean>{
    return await this.classRepository.assignOrRemoveShiftsToClass(classId, shiftIds);
  }

  public async retrieveAssignedShiftsToClassAsync(classId: number): Promise<Shift[]>{
    return await this.classRepository.retrieveAssignedShiftsToClassAsync(classId);
  }
  
  public async getAssignedClassShifts(): Promise<ClassShiftMappedResponseDto[]>{
    return await this.classRepository.getAssignedClassShifts();
  }

}

export default ClassService;
