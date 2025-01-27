import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ExpenseHeadsRoutingModule } from './expense-heads-routing.module';
import { ExpenseHeadsComponent } from './expense-heads.component';
import { SharedModule } from '../../shared/shared.module';


@NgModule({
  declarations: [
    ExpenseHeadsComponent
  ],
  imports: [
    CommonModule,
    ExpenseHeadsRoutingModule,
    SharedModule
  ]
})
export class ExpenseHeadsModule { }
