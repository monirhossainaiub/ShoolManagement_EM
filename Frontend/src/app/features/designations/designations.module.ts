import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DesignationsRoutingModule } from './designations-routing.module';
import { DesignationsComponent } from './designations.component';
import { SharedModule } from '../../shared/shared.module';


@NgModule({
  declarations: [
    DesignationsComponent
  ],
  imports: [
    CommonModule,
    DesignationsRoutingModule,
    SharedModule
  ]
})
export class DesignationsModule { }
