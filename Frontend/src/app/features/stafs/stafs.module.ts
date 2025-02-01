import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { StafsRoutingModule } from './stafs-routing.module';
import { StafsComponent } from './stafs.component';
import { StafDetailComponent } from './components/staf-detail/staf-detail.component';
import { StafFormComponent } from './components/staf-form/staf-form.component';


@NgModule({
  declarations: [
    StafsComponent,
    StafDetailComponent,
    StafFormComponent
  ],
  imports: [
    CommonModule,
    StafsRoutingModule
  ]
})
export class StafsModule { }
