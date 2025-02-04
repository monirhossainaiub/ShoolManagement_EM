import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HostelTypesRoutingModule } from './hostel-types-routing.module';
import { HostelTypesComponent } from './hostel-types.component';
import { SharedModule } from '../../shared/shared.module';


@NgModule({
  declarations: [
    HostelTypesComponent
  ],
  imports: [
    CommonModule,
    HostelTypesRoutingModule,
    SharedModule
  ]
})
export class HostelTypesModule { }
