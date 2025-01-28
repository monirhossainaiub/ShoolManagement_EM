import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'countries', loadChildren: () => import('./features/countries/countries.module').then(m => m.CountriesModule) }, 
  { path: 'groups', loadChildren: () => import('./features/groups/groups.module').then(m => m.GroupsModule) }, 
  { path: 'classes', loadChildren: () => import('./features/classes/classes.module').then(m => m.ClassesModule) }, 
  { path: 'sections', loadChildren: () => import('./features/sections/sections.module').then(m => m.SectionsModule) },
  { path: 'shifts', loadChildren: () => import('./features/shifts/shifts.module').then(m => m.ShiftsModule) },
  { path: 'payment-methods', loadChildren: () => import('./features/payment-methods/payment-methods.module').then(m => m.PaymentMethodsModule) },
  { path: 'income-heads', loadChildren: () => import('./features/income-heads/income-heads.module').then(m => m.IncomeHeadsModule) },
  { path: 'expense-heads', loadChildren: () => import('./features/expense-heads/expense-heads.module').then(m => m.ExpenseHeadsModule) },
  { path: 'expenses', loadChildren: () => import('./features/expenses/expenses.module').then(m => m.ExpensesModule) }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
