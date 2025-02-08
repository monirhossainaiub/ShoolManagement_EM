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
import { Hostel } from './hostel.model';
import { HostelType } from './hostel-type.model';
import { HostelRoom } from './hostel-room.model';
import { RoomType } from './room-type.model';

export const defineAssociations = () => {
  // Group and Class
  Group.belongsToMany(Class, { through: ClassGroups, foreignKey: 'groupId', as: 'classes' });
  Class.belongsToMany(Group, { through: ClassGroups, foreignKey: 'classId', as: 'groups' });

  // Section and Class
  Section.belongsToMany(Class, { through: ClassSections, foreignKey: 'sectionId', as: 'classes' });
  Class.belongsToMany(Section, { through: ClassSections, foreignKey: 'classId', as: 'sections' });

  // Shift and Class
  Shift.belongsToMany(Class, { through: ClassShifts, foreignKey: 'shiftId', as: 'classes' });
  Class.belongsToMany(Shift, { through: ClassShifts, foreignKey: 'classId', as: 'shifts' });

    // Income and IncomeHead 
  Income.belongsTo(IncomeHead, { foreignKey: "headId", as: "incomeHead" });

  // Expense and ExpenseHead
  Expense.belongsTo(ExpenseHead, { foreignKey: 'headId', as: "expenseHead" });

    // Income and paymentmethod associations
  Income.belongsTo(PaymentMethod, { foreignKey: 'paymentMethodId', as: 'paymentMethod' });
  PaymentMethod.hasMany(Income, { foreignKey: 'paymentMethodId', as: 'incomes' });

  // Expenseand paymentmethod associations
  Expense.belongsTo(PaymentMethod, { foreignKey: 'paymentMethodId', as: 'paymentMethod' });
  PaymentMethod.hasMany(Expense, { foreignKey: 'paymentMethodId', as: 'expenses' });

  // Hostel and HostelType. One to Many relation ship between Hostel and HostelType
  Hostel.belongsTo(HostelType, { foreignKey: "typeId", as: "hostelType" });
  HostelType.hasMany(Hostel, { foreignKey: "typeId", as: "hostels" });

  // Hostel and HostelRoom. One to Many relation ship between Hostel and HostelRoom
  Hostel.hasMany(HostelRoom, { foreignKey: "hostelId", as: "rooms" });
  HostelRoom.belongsTo(Hostel, { foreignKey: "hostelId", as: "hostel" });

  // HostelRoom and RoomType. One to Many relation ship between HostelRoom and RoomType
  HostelRoom.belongsTo(RoomType, { foreignKey: "roomTypeId", as: "roomType" });
  RoomType.hasMany(HostelRoom, { foreignKey: "roomTypeId", as: "rooms" });
};
