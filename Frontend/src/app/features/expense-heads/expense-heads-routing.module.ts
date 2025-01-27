import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ExpenseHeadsComponent } from './expense-heads.component';

const routes: Routes = [{ path: '', component: ExpenseHeadsComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ExpenseHeadsRoutingModule { }
