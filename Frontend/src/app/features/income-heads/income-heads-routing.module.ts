import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { IncomeHeadsComponent } from './income-heads.component';

const routes: Routes = [{ path: '', component: IncomeHeadsComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class IncomeHeadsRoutingModule { }
