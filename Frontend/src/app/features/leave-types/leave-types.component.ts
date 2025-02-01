import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlertService } from '../../shared/alert/alert.service';
import { MatDialog } from '@angular/material/dialog';
import { DialogFormComponent } from '../../shared/components/dialog-form/dialog-form.component';
import { ConfirmationDialogData } from '../../shared/services/utility.service';
import { ConfirmationDialogComponent } from '../../shared/components/confirmation-dialog/confirmation-dialog.component';
import { LeaveTypes } from './models/leave-types.model';
import { LeaveTypesService } from '../../core/services/leave-type-service';


@Component({
  selector: 'app-leave-types',
  standalone: false,
  
  templateUrl: './leave-types.component.html',
  styleUrl: './leave-types.component.scss'
})
export class LeaveTypesComponent implements OnInit {
  title='Leave Types List';
  entityName='Leave Types';
  leaveTypesForm: FormGroup;
  leaveTypess: LeaveTypes[] = [];
  leaveTypesFields: any[] = [];
  columns = [
    { field: 'name', header: 'Name', width: '30%' },
    { field: 'description', header: 'Description', width: 'auto' },
    // { field: 'active', header: 'Active', type: "checkbox", width: 'auto' },
  ];

  constructor(
    private leaveTypesService: LeaveTypesService,
    private alertService: AlertService,
    private fb: FormBuilder,
    private dialog: MatDialog,
    private cdr: ChangeDetectorRef // Add ChangeDetectorRef here
  ) {
    this.leaveTypesForm = this.fb.group({});
    this.generateFormFields();    
  }

  generateFormFields(){
    this.leaveTypesFields = [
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
      // {
      //   name: 'active',
      //   label: 'Active',
      //   type: 'checkbox',
      //   validators: [],
      // },
    ];
  }

  ngOnInit(): void {
    this.getAll();
  }

  getAll() {
    this.leaveTypesService.getAll().subscribe({
      next: (data: LeaveTypes[]) => {
        this.leaveTypess = data;
      },
      error: (error: any) => {
        this.alertService.showAlert('danger', error.error.errors?.[0]);
      },
    });
  }

  addNewItem() {
    let leaveTypes: LeaveTypes = {
      name: '',
      description: '',
      // active: true
    };
    this.openDialog(leaveTypes);
  }

  editItem(leaveTypes: LeaveTypes) {
    this.openDialog(leaveTypes);
  }

  deleteItem(leaveTypes: LeaveTypes) {
    this.deleteDialog(leaveTypes);
  }

  openDialog(item?: LeaveTypes) {
    const dialogRef = this.dialog.open(DialogFormComponent, {
      // width: '600px',
      // height: '500px',
      disableClose: true,
      data: {
        entityName: 'LeaveTypes',
        form: this.fb.group(this.createFormControls(item)),
        fields: this.leaveTypesFields,
      },
    });

    dialogRef.afterClosed().subscribe((result: LeaveTypes) => {
      if (result) {
        result.name = result.name?.trim();

        if (!result.id) {
          this.leaveTypesService.add(result).subscribe({
            next: (data: LeaveTypes) => {
              this.leaveTypess = [data, ...this.leaveTypess];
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
          this.leaveTypesService.update(result.id, result).subscribe({
            next: (data: LeaveTypes) => {
              const index = this.leaveTypess.findIndex(
                (category) => category.id === result.id
              );
              if (index !== -1) {
                this.leaveTypess = [
                  ...this.leaveTypess.slice(0, index),
                  { ...data },
                  ...this.leaveTypess.slice(index + 1),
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

  deleteDialog(item: LeaveTypes): void {
    const dialogData: ConfirmationDialogData = {
      title: 'Delete LeaveTypes',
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
        this.leaveTypesService.delete(item.id!).subscribe({
          next: () => {
            this.leaveTypess = this.leaveTypess.filter(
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

  createFormControls(item?: LeaveTypes) {
    const controls: Record<string, any> = {};

    this.leaveTypesFields.forEach((field: any) => {
      const fieldName = field.name as keyof LeaveTypes;
      controls[fieldName] = [
        item ? item[fieldName] : '',
        field['validators'] || [], // Access 'validators' through an index signature
      ];
    });

    return controls;
  }
}
