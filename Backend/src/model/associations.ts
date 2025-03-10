//associations.ts
import { Class } from './class.model';
import { Group } from './group.model';
import { ClassGroups } from './class-group.model';
import { Section } from './section.model';
import { ClassSections } from './class-section.model';
import { Shift } from './shift.model';
import { ClassShifts } from './class-shift.model';
import { Income } from './income.model';
import { IncomeHead } from './incomeHead.model';
import { Expense } from './expense.model';
import { ExpenseHead } from './expenseHead.model';
import { PaymentMethod } from './paymentMethod.model';
import { EntityFile } from './file-entity.model';
import { Guardian } from './guardian.model';
import { File } from "../model/file.model";
import { Hostel } from './hostel.model';
import { HostelType } from './hostel-type.model';
import { RoomType } from './room-type.model';
import { HostelRoom } from './hostel-room.model';

export const defineAssociations = () => {
  // Group and Class
  Group.belongsToMany(Class, { through: ClassGroups, foreignKey: 'groupId', as: 'Classes' });
  Class.belongsToMany(Group, { through: ClassGroups, foreignKey: 'classId', as: 'Groups' });

  // Section and Class
  Section.belongsToMany(Class, { through: ClassSections, foreignKey: 'sectionId', as: 'Classes' });
  Class.belongsToMany(Section, { through: ClassSections, foreignKey: 'classId', as: 'Sections' });

  // Shift and Class
  Shift.belongsToMany(Class, { through: ClassShifts, foreignKey: 'shiftId', as: 'Classes' });
  Class.belongsToMany(Shift, { through: ClassShifts, foreignKey: 'classId', as: 'Shifts' });

    // Income and IncomeHead 
  Income.belongsTo(IncomeHead, { foreignKey: "headId", as: "IncomeHead" });

  // Expense and ExpenseHead
  Expense.belongsTo(ExpenseHead, { foreignKey: 'headId', as: "ExpenseHead" });

    // Income and paymentmethod associations
  Income.belongsTo(PaymentMethod, { foreignKey: 'paymentMethodId', as: 'PaymentMethod' });
  PaymentMethod.hasMany(Income, { foreignKey: 'paymentMethodId', as: 'Incomes' });

  // Expenseand paymentmethod associations
  Expense.belongsTo(PaymentMethod, { foreignKey: 'paymentMethodId', as: 'PaymentMethod' });
  PaymentMethod.hasMany(Expense, { foreignKey: 'paymentMethodId', as: 'Expenses' });

  // Define associations
  Guardian.hasMany(EntityFile, { foreignKey: 'entityId', as: 'files' });
  EntityFile.belongsTo(Guardian, { foreignKey: 'entityId' });
  EntityFile.belongsTo(File, { foreignKey: 'fileId' });

  // Hostel and HostelType associations
  Hostel.belongsTo(HostelType, { foreignKey: 'typeId', as: 'hostelType' });
  HostelType.hasMany(Hostel, { foreignKey: 'typeId', as: 'hostels' });

  // HostelRoom and RoomType associations
  HostelRoom.belongsTo(Hostel, { foreignKey: "hostelId", as: "hostel" });
  Hostel.hasMany(HostelRoom, { foreignKey: "hostelId", as: "hostelRooms" });
  
  HostelRoom.belongsTo(RoomType, { foreignKey: "roomTypeId", as: "roomType" });
  RoomType.hasMany(HostelRoom, { foreignKey: "roomTypeId", as: "hostelRooms" });
  
};
