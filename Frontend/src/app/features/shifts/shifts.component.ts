import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlertService } from '../../shared/alert/alert.service';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmationDialogComponent } from '../../shared/components/confirmation-dialog/confirmation-dialog.component';
import { ConfirmationDialogData } from '../../shared/services/utility.service';
import { DialogFormComponent } from '../../shared/components/dialog-form/dialog-form.component';
import { Field, Shift } from './models/shift.model';
import { ShiftService } from '../../core/services/shift-service';


@Component({
    selector: 'app-shifts',
    templateUrl: './shifts.component.html',
    styleUrl: './shifts.component.scss',
    standalone: false
})
export class ShiftsComponent implements OnInit {
  title = 'Shifts';
  entityName = 'Shift';
  shiftForm: FormGroup;
  shifts: Shift[] = [];
  shiftFields: any[] = [];
  columns = [
    { field: 'name', header: 'Name', width: '30%' },
    { field: 'description', header: 'Description', width: 'auto' },
    { field: 'startTime', header: 'Start Time', width: 'auto', isTimeField: true },
    { field: 'endTime', header: 'End Time', width: 'auto', isTimeField: true },
    { field: 'active', header: 'Active',  type: 'checkbox', width: 'auto' },
  ];

  constructor(
    private shiftService: ShiftService,
    private alertService: AlertService,
    private fb: FormBuilder,
    private dialog: MatDialog,
    private cdr: ChangeDetectorRef // Add ChangeDetectorRef here
  ) {
    this.shiftForm = this.fb.group({});
    this.generateFormFields();    
  }

  generateFormFields() {
    this.shiftFields = [
      { name: 'id', label: 'ID', type: 'hidden' },
      {
        name: 'name',
        label: 'Name',
        type: 'text',
        validators: [Validators.required],
      },
      {
        name: 'description',
        label: 'Description',
        type: 'textarea',
        validators: [],
      },
      {
        name: 'startTime',
        label: 'Start Time',
        type: 'time', // Use 'time' for timepicker
        validators: [Validators.required],
      },
      {
        name: 'endTime',
        label: 'End Time',
        type: 'time', // Use 'time' for timepicker
        validators: [Validators.required],
      },
      {
        name: 'active',
        label: 'Active',
        type: 'checkbox',
        validators: [],
      },
    ];
  }
  
  ngOnInit(): void {
    this.getAll();
  }

  getAll() {
    this.shiftService.getAll().subscribe({
      next: (data: Shift[]) => {
        this.shifts = data;
      },
      error: (error: any) => {
        this.alertService.showAlert('danger', error.error.errors?.[0]);
      },
    });
  }

  addNewItem() {
    const startTime = new Date(); // Set an initial value for the timepicker
    const endTime = new Date(); // Set an initial value for the timepicker
    startTime.setHours(9, 0, 0); 
    endTime.setHours(12, 30, 0); 
    let shift: Shift = {
      name: '',
      description: '',
      active: true,
      startTime: '09:00', // Default start time
      endTime: '12:30',   // Default end time
    };
    this.openDialog(shift);
  }
  

  editItem(shift: Shift) {
    this.openDialog(shift);
  }

  deleteItem(shift: Shift) {
    this.deleteDialog(shift);
  }

  openDialog(item: Shift) {
    const dialogRef = this.dialog.open(DialogFormComponent, {
      // width: '600px',
      // height: '500px',
      disableClose: true,
      data: {
        entityName: 'Shift',
        form: this.fb.group(this.createFormControls({
          ...item,
          startTime: item?.startTime || '09:00', // Default to '09:00' if undefined
          endTime: item?.endTime || '12:30',    // Default to '12:30' if undefined
        })),
        fields: this.shiftFields,
      },
    });

    dialogRef.afterClosed().subscribe((result: Shift) => {
      if (result) {
        result.startTime = this.formatTime(result.startTime);
        result.endTime = this.formatTime(result.endTime);
        result.name = result.name?.trim();

        if (!result.id) {
          this.shiftService.add(result).subscribe({
            next: (data: Shift) => {
              this.shifts = [data, ...this.shifts];
              this.alertService.showAlert(
                'success',
                `${data.name} added succesfully`
              );
            },
            error: (error: any) => {
              this.alertService.showAlert('danger', error.error.errors?.[0]);
            },
          });
        } else {
          this.shiftService.update(result.id, result).subscribe({
            next: (data: Shift) => {
              const index = this.shifts.findIndex(
                (category) => category.id === result.id
              );
              if (index !== -1) {
                this.shifts = [
                  ...this.shifts.slice(0, index),
                  { ...data },
                  ...this.shifts.slice(index + 1),
                ];
              }
              this.alertService.showAlert(
                'success',
                `${data.name} updated successfully`
              );
            },
            error: (error: any) => {
              this.alertService.showAlert('danger', error.error.errors?.[0]);
            },
          });
        }
      }
    });
  }

  formatTime(time: string | null): string {
    if (!time) return '00:00';
    const date = new Date(`1970-01-01T${time}Z`); // Parse time string
    const hours = date.getUTCHours().toString().padStart(2, '0');
    const minutes = date.getUTCMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  }
  
  deleteDialog(item: Shift): void {
    const dialogData: ConfirmationDialogData = {
      title: 'Delete Shift',
      message: `Are you sure you want to delete ${item.name}?`,
      confirmButtonText: 'Delete',
      cancelButtonText: 'Cancel',
    };

    const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
      width: '400px',
      data: dialogData,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.shiftService.delete(item.id!).subscribe({
          next: () => {
            this.shifts = this.shifts.filter(
              (attr) => attr.id !== item.id
            );
            this.alertService.showAlert(
              'success',
              `${item.name} deleted successfully`
            );
          },
          error: (error: any) => {
            const errorMessage =
              error.error.errors?.[0] || `Failed to delete ${item.name}`; // Use the first error or fallback message
            this.alertService.showAlert('danger', errorMessage);
          },
        });
      }
    });
  }

  createFormControls(item?: Shift) {
    const controls: Record<string, any> = {};

    this.shiftFields.forEach((field: Field) => {
      const fieldName = field.name as keyof Shift;
      controls[fieldName] = [
        item ? item[fieldName] : '',
        field['validators'] || [], // Access 'validators' through an index signature
      ];
    });

    return controls;
  }

}
