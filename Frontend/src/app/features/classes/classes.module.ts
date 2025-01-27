import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ClassesRoutingModule } from './classes-routing.module';
import { ClassesComponent } from './classes.component';
import { SharedModule } from '../../shared/shared.module';
import { ClassGroupsComponent } from './class-groups/class-groups.component';
import { ClassGroupDialogComponent } from './class-groups/class-group-dialog.component';
import { NgSelectModule } from '@ng-select/ng-select';
import { ClassSectionsComponent } from './class-sections/class-sections.component';
import { ClassSectionDialogComponent } from './class-sections/class-section-dialog/class-section-dialog.component';
import { ClassShiftsComponent } from './class-shifts/class-shifts.component';
import { ClassShiftDialogComponent } from './class-shifts/class-shift-dialogs/class-shift-dialog.component';

@NgModule({
  declarations: [
    ClassesComponent,
    ClassGroupsComponent,
    ClassGroupDialogComponent,
    ClassSectionsComponent,
    ClassSectionDialogComponent,
    ClassShiftsComponent,
    ClassShiftDialogComponent
  ],
  imports: [
    CommonModule,
    ClassesRoutingModule,

    SharedModule,
    NgSelectModule,
  ]
})
export class ClassesModule { }
