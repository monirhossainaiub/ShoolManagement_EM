import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { path: '', redirectTo: '/', pathMatch: 'full' },
  { path: 'countries', loadChildren: () => import('./features/countries/countries.module').then(m => m.CountriesModule) }, 
  { path: 'groups', loadChildren: () => import('./features/groups/groups.module').then(m => m.GroupsModule) }, 
  { path: 'classes', loadChildren: () => import('./features/classes/classes.module').then(m => m.ClassesModule) }, 
  { path: 'sections', loadChildren: () => import('./features/sections/sections.module').then(m => m.SectionsModule) },
  { path: 'shifts', loadChildren: () => import('./features/shifts/shifts.module').then(m => m.ShiftsModule) },
  { path: 'payment-methods', loadChildren: () => import('./features/payment-methods/payment-methods.module').then(m => m.PaymentMethodsModule) },
  { path: 'income-heads', loadChildren: () => import('./features/income-heads/income-heads.module').then(m => m.IncomeHeadsModule) },
  { path: 'expense-heads', loadChildren: () => import('./features/expense-heads/expense-heads.module').then(m => m.ExpenseHeadsModule) },
  { path: 'expenses', loadChildren: () => import('./features/expenses/expenses.module').then(m => m.ExpensesModule) },
  { path: 'designations', loadChildren: () => import('./features/designations/designations.module').then(m => m.DesignationsModule) },
  { path: 'departments', loadChildren: () => import('./features/departments/departments.module').then(m => m.DepartmentsModule) },
  { path: 'leave-types', loadChildren: () => import('./features/leave-types/leave-types.module').then(m => m.LeaveTypesModule) },
  { path: 'stafs', loadChildren: () => import('./features/stafs/stafs.module').then(m => m.StafsModule) },
  { path: 'contract-types', loadChildren: () => import('./features/contract-type/contract-type.module').then(m => m.ContractTypeModule) },
  { path: 'roles', loadChildren: () => import('./roles/roles.module').then(m => m.RolesModule) },
  { path: 'fee-heads', loadChildren: () => import('./features/fee-heads/fee-heads.module').then(m => m.FeeHeadsModule) },
  { path: 'hostel-types', loadChildren: () => import('./features/hostel-types/hostel-types.module').then(m => m.HostelTypesModule) },
  { path: 'hostels', loadChildren: () => import('./features/hostels/hostels.module').then(m => m.HostelsModule) },
  { path: 'room-types', loadChildren: () => import('./features/room-types/room-types.module').then(m => m.RoomTypesModule) },
  { path: 'hostel-rooms', loadChildren: () => import('./features/hostel-rooms/hostel-rooms.module').then(m => m.HostelRoomsModule) },
  { path: 'students', loadChildren: () => import('./features/students/students.module').then(m => m.StudentsModule) }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
