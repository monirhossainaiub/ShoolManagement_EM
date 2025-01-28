import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgbAlertModule, NgbModule } from '@ng-bootstrap/ng-bootstrap';

//material 
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule } from '@angular/material/dialog';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatNativeDateModule, MatOptionModule } from '@angular/material/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AlertComponent } from './alert/alert.component';
import { LoaderComponent } from './loader/loader.component';
import { ConfirmationDialogComponent } from './components/confirmation-dialog/confirmation-dialog.component';
import { TableComponent } from './components/table/table.component';
import { TableParentCollapseComponent } from './components/table-parent-collapse/table-parent-collapse.component';
import { MatRadioModule } from '@angular/material/radio';
import { provideNativeDateAdapter } from '@angular/material/core';
import { DialogFormComponent } from './components/dialog-form/dialog-form.component';
import {MatSliderModule} from '@angular/material/slider';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MatTimepickerModule} from '@angular/material/timepicker';
import {MatProgressBarModule} from '@angular/material/progress-bar';
import { FlexLayoutModule } from '@ngbracket/ngx-layout';

@NgModule({
  declarations: [
    TableComponent,
    DialogFormComponent,
    ConfirmationDialogComponent,
    LoaderComponent,
    AlertComponent,
    TableParentCollapseComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    NgbModule,
    NgbAlertModule,

    //material 
    MatIconModule,
    MatDialogModule,
    MatTableModule,
    MatButtonModule,
    MatCheckboxModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatOptionModule,
    MatProgressSpinnerModule,
    MatRadioModule,
    MatNativeDateModule,
    MatSliderModule,
    MatDatepickerModule,
    MatTimepickerModule,
    MatProgressBarModule,
    FlexLayoutModule,
  ],
  exports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    NgbModule,
    //NgbAlertModule,

    //material 
    MatIconModule,
    MatDialogModule,
    MatTableModule,
    MatButtonModule,
    MatCheckboxModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatOptionModule,
    MatProgressSpinnerModule,
    MatRadioModule,
    MatNativeDateModule,
    MatSliderModule,
    MatDatepickerModule,
    MatTimepickerModule,
    FlexLayoutModule,
    MatProgressBarModule,

    TableComponent, // Ensure TableComponent is exported
    TableParentCollapseComponent,
    LoaderComponent,
    AlertComponent
  ],
  providers: [provideNativeDateAdapter()],
})
export class SharedModule { }
