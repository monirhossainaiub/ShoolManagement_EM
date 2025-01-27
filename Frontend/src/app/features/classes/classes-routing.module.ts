import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ClassesComponent } from './classes.component';
import { ClassGroupsComponent } from './class-groups/class-groups.component';
import { ClassSectionsComponent } from './class-sections/class-sections.component';
import { ClassShiftsComponent } from './class-shifts/class-shifts.component';

const routes: Routes = [
  { path: '', component: ClassesComponent },
  { path: 'class-groups', component: ClassGroupsComponent },
  { path: 'class-sections', component: ClassSectionsComponent },
  { path: 'class-shifts', component: ClassShiftsComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ClassesRoutingModule { }
