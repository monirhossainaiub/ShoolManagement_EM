import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HostelsRoutingModule } from './hostels-routing.module';
import { HostelsComponent } from './hostels.component';
import { SharedModule } from '../../shared/shared.module';


@NgModule({
  declarations: [
    HostelsComponent
  ],
  imports: [
    CommonModule,
    HostelsRoutingModule,
    SharedModule
  ]
})
export class HostelsModule { }
