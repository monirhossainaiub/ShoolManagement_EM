import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { IncomeHeadsRoutingModule } from './income-heads-routing.module';
import { IncomeHeadsComponent } from './income-heads.component';
import { SharedModule } from '../../shared/shared.module';


@NgModule({
  declarations: [
    IncomeHeadsComponent
  ],
  imports: [
    CommonModule,
    IncomeHeadsRoutingModule,
    SharedModule
  ]
})
export class IncomeHeadsModule { }
