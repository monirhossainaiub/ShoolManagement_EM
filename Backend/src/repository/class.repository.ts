import { Op, Optional } from "sequelize";
import { Class } from "../model/class.model";
import { Group } from "../model/group.model";
import { ClassGroupMappedResponseDto, ClassGroups } from "../model/class-group.model";
import { Section } from "../model/section.model";
import { Shift } from "../model/shift.model";
import { ClassSectionMappedResponseDto, ClassSections } from "../model/class-section.model";
import { ClassShiftMappedResponseDto, ClassShifts } from "../model/class-shift.model";

class ClassRepository {
  private static classRepository: ClassRepository;

  private constructor() {}

  public static getInstance() {
    if (!this.classRepository) {
      this.classRepository = new ClassRepository();
    }
    return this.classRepository;
  }

  public async getAll(active?: boolean): Promise<Class[]> {
    const whereCondition = active !== undefined ? { active } : {};
    let results = await Class.findAll({
      where: whereCondition,
      order: [["name", "ASC"]],
    });
    return results.map((country: any) => country.get() as Class);
  }

  public async getById(id: number): Promise<Class | null> {
    let result = await Class.findByPk(id);
    return result?.get() as Class;
  }

  public async create(classm: Class): Promise<Class | null> {
    let result = await Class.create(classm as Optional<any, "id">);
    return result.get() as Class;
  }

  public async update(id: number, classm: Class): Promise<Class | null> {
    const [rowsUpdated] = await Class.update(
      { name: classm.name, description: classm.description },
      { where: { id: id } }
    );
  
    if (rowsUpdated > 0) {
      const updatedClass = await Class.findByPk(id);
      return updatedClass;
    }
  
    return null;
  }
  

  public async delete(id: number): Promise<boolean> {
    const result = await Class.findByPk(id);
    if (result) {
      await Class.destroy({ where: { id } });
      return true;
    }
    return false;
  }

  public async isExist(id: number | null, name: string): Promise<boolean> {
    const condition: any = { name };

    // If `id` is provided, exclude the current object from the check
    if (id) {
      condition.id = { [Op.ne]: id }; // `Op.ne` means "not equal"
    }

    const result = await Class.findOne({ where: condition });
    return !!result;
  }

  //class group
  public async assignOrRemoveGroupsToClass(
    classId: number,
    groupIds: number[]
  ): Promise<boolean> {
    try {
      // Fetch the class with associated groups using the alias
      const existingClass = await Class.findByPk(classId, {
        include: {
          model: Group,
          as: 'groups', // Ensure the alias matches the association
          through: { attributes: [] }, // Exclude join table attributes
        },
      });
  
      if (!existingClass) {
        throw new Error(`Class with ID '${classId}' was not found.`);
      }
  
      // Ensure `Groups` is accessible and correctly typed
      const classWithGroups = existingClass as InstanceType<typeof Class> & {
        groups: { id: number }[];
      };
  
      // Get the IDs of currently associated groups
      const existingGroupIds = classWithGroups.groups.map((group) => group.id);
  
      // Determine groups to add and remove
      const groupsToAdd = groupIds.filter((id) => !existingGroupIds.includes(id));
      const groupsToRemove = existingGroupIds.filter((id) => !groupIds.includes(id));
  
      // Add new group associations only if needed
      if (groupsToAdd.length > 0) {
        await ClassGroups.bulkCreate(
          groupsToAdd.map((groupId) => ({
            classId,
            groupId,
          })),
          {
            ignoreDuplicates: true, // Ensures duplicate records are ignored
          }
        );
      }
  
      // Remove unwanted group associations only if needed
      if (groupsToRemove.length > 0) {
        await ClassGroups.destroy({
          where: {
            classId,
            groupId: groupsToRemove,
          },
        });
      }
  
      return true;
    } catch (error) {
      // Log the error for detailed debugging
      console.error('Error in assignOrRemoveGroupsToClass:', error);
  
      // Customize the error message for the client
      throw new Error('Failed to assign or remove groups to/from the class');
    }
  }
  
  public async retrieveAssignedGroupsToClassAsync(classId: number): Promise<Group[]> {
    try {
      // Fetch the class along with its associated groups using the alias 'Groups'
      const existingClass = await Class.findOne({
        where: { id: classId },
        include: [
          {
            model: Group,
            as: 'groups', // Alias for the relation
            through: { attributes: [] }, // Exclude join table attributes
          },
        ],
      });
  
      // Check if the class exists
      if (!existingClass) {
        throw new Error(`Class with ID '${classId}' was not found.`);
      }
      return existingClass.groups || [];
    } catch (error:any) {
      // Handle and log errors
      console.error(`Error retrieving groups for class ID '${classId}':`, error);
      throw new Error('Failed to retrieve assigned groups for the class.');
    }
  }
  
  public async getAssignedClassGroups(): Promise<ClassGroupMappedResponseDto[]>{
    // Transform results into the desired response structure
    const results = await Class.findAll({
      include: [
        {
          model: Group,
          as: 'groups', // Assuming alias 'Groups' is used in the association
          through: { attributes: [] }, // Exclude join table attributes
          required: true, // Ensures only classes with associated groups are included
        },
      ],
      // attributes: ['id', 'name', 'description'], // Fetch only class id, name, and description
    });
    

    return results.map((classItem: any) => {
      const classData = classItem.toJSON(); // Convert Sequelize instance to plain object
  
      return classData;
    });
    
  }

  //class section
  public async assignOrRemoveSectionsToClass(
    classId: number,
    sectionIds: number[]
  ): Promise<boolean> {
    try {
      // Fetch the class with associated sections using the alias
      const existingClass = await Class.findByPk(classId, {
        include: {
          model: Section,
          as: 'sections', // Ensure the alias matches the association
          through: { attributes: [] }, // Exclude join table attributes
        },
      });
  
      if (!existingClass) {
        throw new Error(`Class with ID '${classId}' was not found.`);
      }
  
      // Ensure `Sections` is accessible and correctly typed
      const classWithSections = existingClass as InstanceType<typeof Class> & {
        sections: { id: number }[];
      };
  
      // Get the IDs of currently associated sections
      const existingSectionIds = classWithSections.sections.map((section) => section.id);
  
      // Determine sections to add and remove
      const sectionsToAdd = sectionIds.filter((id) => !existingSectionIds.includes(id));
      const sectionsToRemove = existingSectionIds.filter((id) => !sectionIds.includes(id));
  
      // Add new section associations only if needed
      if (sectionsToAdd.length > 0) {
        await ClassSections.bulkCreate(
          sectionsToAdd.map((sectionId) => ({
            classId,
            sectionId,
          })),
          {
            ignoreDuplicates: true, // Ensures duplicate records are ignored
          }
        );
      }
  
      // Remove unwanted section associations only if needed
      if (sectionsToRemove.length > 0) {
        await ClassSections.destroy({
          where: {
            classId,
            sectionId: sectionsToRemove,
          },
        });
      }
  
      return true;
    } catch (error) {
      // Log the error for detailed debugging
      console.error('Error in assignOrRemoveSectionsToClass:', error);
  
      // Customize the error message for the client
      throw new Error('Failed to assign or remove sections to/from the class');
    }
  }
  
  public async retrieveAssignedSectionsToClassAsync(classId: number): Promise<Section[]> {
    try {
      // Fetch the class along with its associated sections using the correct alias 'sections'
      const existingClass = await Class.findOne({
        where: { id: classId },
        include: [
          {
            model: Section,
            as: 'sections', // Correct alias based on your association
            through: { attributes: [] }, // Exclude join table attributes
          },
        ],
        order: [['name', 'ASC']], // Move order outside include
      });
  
      // Ensure existingClass is found and has associated sections
      if (!existingClass) {
        throw new Error(`Class with ID '${classId}' not found.`);
      }
  
      // Correctly access the associated sections using 'sections'
      return existingClass.sections || [];
    } catch (error: any) {
      console.error(`Error retrieving sections for class ID '${classId}':`, error);
      throw new Error(error?.message);
    }
  }
  
  public async getAssignedClassSections(): Promise<ClassSectionMappedResponseDto[]> {
    // Fetch results with the necessary associations
    const results = await Class.findAll({
      include: [
        {
          model: Section,
          as: 'sections', // Alias for the association
          through: { attributes: [] }, // Exclude join table attributes
          required: true, // Ensures only classes with associated sections are included
        },
      ],
    });
  
    // Map the results and rename 'Sections' to 'sections'
    return results.map((classItem: any) => {
      const classData = classItem.toJSON(); // Convert Sequelize instance to plain object
      return classData;
    });
  }

  //class shift
  public async assignOrRemoveShiftsToClass(
    classId: number,
    shiftIds: number[]
  ): Promise<boolean> {
    try {
      // Fetch the class with associated shifts using the alias
      const existingClass = await Class.findByPk(classId, {
        include: {
          model: Shift,
          as: 'shifts', // Ensure the alias matches the association
          through: { attributes: [] }, // Exclude join table attributes
        },
      });
  
      if (!existingClass) {
        throw new Error(`Class with ID '${classId}' was not found.`);
      }
  
      // Ensure `Shifts` is accessible and correctly typed
      const classWithShifts = existingClass as InstanceType<typeof Class> & {
        shifts: { id: number }[];
      };
  
      // Get the IDs of currently associated shifts
      const existingShiftIds = classWithShifts.shifts.map((shift) => shift.id);
  
      // Determine shifts to add and remove
      const shiftsToAdd = shiftIds.filter((id) => !existingShiftIds.includes(id));
      const shiftsToRemove = existingShiftIds.filter((id) => !shiftIds.includes(id));
  
      // Add new shift associations only if needed
      if (shiftsToAdd.length > 0) {
        await ClassShifts.bulkCreate(
          shiftsToAdd.map((shiftId) => ({
            classId,
            shiftId,
          })),
          {
            ignoreDuplicates: true, // Ensures duplicate records are ignored
          }
        );
      }
  
      // Remove unwanted shift associations only if needed
      if (shiftsToRemove.length > 0) {
        await ClassShifts.destroy({
          where: {
            classId,
            shiftId: shiftsToRemove,
          },
        });
      }
  
      return true;
    } catch (error) {
      // Log the error for detailed debugging
      console.error('Error in assignOrRemoveShiftsToClass:', error);
  
      // Customize the error message for the client
      throw new Error('Failed to assign or remove shifts to/from the class');
    }
  }
  
  public async retrieveAssignedShiftsToClassAsync(classId: number): Promise<Shift[]> {
    try {
      // Fetch the class along with its associated shifts using the alias 'Shifts'
      const existingClass = await Class.findOne({
        where: { id: classId },
        include: [
          {
            model: Shift,
            as: 'shifts', // Alias for the relation
            through: { attributes: [] }, // Exclude join table attributes
            order: [['name', 'ASC']],
          },
        ],
      });
  
      // Check if the class exists
      if (!existingClass) {
        throw new Error(`Class with ID '${classId}' was not found.`);
      }
      return existingClass.shifts || [];
    } catch (error) {
      // Handle and log errors
      console.error(`Error retrieving shifts for class ID '${classId}':`, error);
      throw new Error('Failed to retrieve assigned shifts for the class.');
    }
  }
  
  public async getAssignedClassShifts(): Promise<ClassShiftMappedResponseDto[]> {
    // Fetch results with the necessary associations
    const results = await Class.findAll({
      include: [
        {
          model: Shift,
          as: 'shifts', // Alias for the association
          through: { attributes: [] }, // Exclude join table attributes
          required: true, // Ensures only classes with associated shifts are included
        },
      ],
    });
  
    return results.map((classItem: any) => {
      const classData = classItem.toJSON(); // Convert Sequelize instance to plain object
      return classData;
    });
  }
}

export default ClassRepository;
