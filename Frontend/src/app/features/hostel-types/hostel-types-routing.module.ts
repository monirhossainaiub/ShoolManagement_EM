import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HostelTypesComponent } from './hostel-types.component';

const routes: Routes = [{ path: '', component: HostelTypesComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HostelTypesRoutingModule { }
