import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HostelRoomsComponent } from './hostel-rooms.component';

const routes: Routes = [{ path: '', component: HostelRoomsComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HostelRoomsRoutingModule { }
