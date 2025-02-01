import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { LeaveTypesRoutingModule } from './leave-types-routing.module';
import { LeaveTypesComponent } from './leave-types.component';
import { SharedModule } from '../../shared/shared.module';


@NgModule({
  declarations: [
    LeaveTypesComponent
  ],
  imports: [
    CommonModule,
    LeaveTypesRoutingModule,
    SharedModule
  ]
})
export class LeaveTypesModule { }
