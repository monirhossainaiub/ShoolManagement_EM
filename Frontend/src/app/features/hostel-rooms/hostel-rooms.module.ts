import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HostelRoomsRoutingModule } from './hostel-rooms-routing.module';
import { HostelRoomsComponent } from './hostel-rooms.component';
import { SharedModule } from '../../shared/shared.module';


@NgModule({
  declarations: [
    HostelRoomsComponent
  ],
  imports: [
    CommonModule,
    HostelRoomsRoutingModule,
    SharedModule
  ]
})
export class HostelRoomsModule { }
