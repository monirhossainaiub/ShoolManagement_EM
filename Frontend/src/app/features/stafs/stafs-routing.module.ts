import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { StafsComponent } from './stafs.component';

const routes: Routes = [{ path: '', component: StafsComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class StafsRoutingModule { }
