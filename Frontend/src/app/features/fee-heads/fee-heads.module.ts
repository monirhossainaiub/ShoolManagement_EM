import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FeeHeadsRoutingModule } from './fee-heads-routing.module';
import { FeeHeadsComponent } from './fee-heads.component';
import { SharedModule } from '../../shared/shared.module';


@NgModule({
  declarations: [
    FeeHeadsComponent
  ],
  imports: [
    CommonModule,
    FeeHeadsRoutingModule,
    SharedModule
  ]
})
export class FeeHeadsModule { }
