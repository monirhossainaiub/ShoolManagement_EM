import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RoomTypesRoutingModule } from './room-types-routing.module';
import { RoomTypesComponent } from './room-types.component';
import { SharedModule } from '../../shared/shared.module';


@NgModule({
  declarations: [
    RoomTypesComponent
  ],
  imports: [
    CommonModule,
    RoomTypesRoutingModule, 
    SharedModule
  ]
})
export class RoomTypesModule { }
