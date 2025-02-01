import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LeaveTypesComponent } from './leave-types.component';

const routes: Routes = [{ path: '', component: LeaveTypesComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LeaveTypesRoutingModule { }
