import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RoomTypesComponent } from './room-types.component';

const routes: Routes = [{ path: '', component: RoomTypesComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RoomTypesRoutingModule { }
