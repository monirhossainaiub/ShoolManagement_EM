import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { StudentsComponent } from './students.component';
import { StudentCreateComponent } from './student-create/student-create.component';

const routes: Routes = [
  { path: '', component: StudentsComponent },
  { path: 'create', component: StudentCreateComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class StudentsRoutingModule { }
