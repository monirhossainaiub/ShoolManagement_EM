import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlertService } from '../../shared/alert/alert.service';
import { MatDialog } from '@angular/material/dialog';
import { DialogFormComponent } from '../../shared/components/dialog-form/dialog-form.component';
import { ConfirmationDialogData } from '../../shared/services/utility.service';
import { ConfirmationDialogComponent } from '../../shared/components/confirmation-dialog/confirmation-dialog.component';

import { Department } from './models/departments.model';
import { DepartmentService } from '../../core/services/department-service';

@Component({
  selector: 'app-departments',
  standalone: false,
  
  templateUrl: './departments.component.html',
  styleUrl: './departments.component.scss'
})
export class DepartmentsComponent implements OnInit {
  title='Department List';
  entityName='Department';
  departmentForm: FormGroup;
  departments: Department[] = [];
  departmentFields: any[] = [];
  columns = [
    { field: 'name', header: 'Name', width: '30%' },
    { field: 'description', header: 'Description', width: 'auto' },
    // { field: 'active', header: 'Active', type: "checkbox", width: 'auto' },
  ];

  constructor(
    private departmentService: DepartmentService,
    private alertService: AlertService,
    private fb: FormBuilder,
    private dialog: MatDialog,
    private cdr: ChangeDetectorRef // Add ChangeDetectorRef here
  ) {
    this.departmentForm = this.fb.group({});
    this.generateFormFields();    
  }

  generateFormFields(){
    this.departmentFields = [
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
    this.departmentService.getAll().subscribe({
      next: (data: Department[]) => {
        this.departments = data;
      },
      error: (error) => {
        this.alertService.showAlert('danger', error.error.errors?.[0]);
      },
    });
  }

  addNewItem() {
    let department: Department = {
      name: '',
      description: '',
      // active: true
    };
    this.openDialog(department);
  }

  editItem(department: Department) {
    this.openDialog(department);
  }

  deleteItem(department: Department) {
    this.deleteDialog(department);
  }

  openDialog(item?: Department) {
    const dialogRef = this.dialog.open(DialogFormComponent, {
      // width: '600px',
      // height: '500px',
      disableClose: true,
      data: {
        entityName: 'Department',
        form: this.fb.group(this.createFormControls(item)),
        fields: this.departmentFields,
      },
    });

    dialogRef.afterClosed().subscribe((result: Department) => {
      if (result) {
        result.name = result.name?.trim();

        if (!result.id) {
          this.departmentService.add(result).subscribe({
            next: (data: Department) => {
              this.departments = [data, ...this.departments];
              this.alertService.showAlert(
                'success',
                `${data.name} added succesfully`
              );
            },
            error: (error) => {
              this.alertService.showAlert('danger', error.error.errors?.[0]);
            },
          });
        } else {
          this.departmentService.update(result.id, result).subscribe({
            next: (data: Department) => {
              const index = this.departments.findIndex(
                (category) => category.id === result.id
              );
              if (index !== -1) {
                this.departments = [
                  ...this.departments.slice(0, index),
                  { ...data },
                  ...this.departments.slice(index + 1),
                ];
              }
              this.alertService.showAlert(
                'success',
                `${data.name} updated successfully`
              );
            },
            error: (error) => {
              this.alertService.showAlert('danger', error.error.errors?.[0]);
            },
          });
        }
      }
    });
  }

  deleteDialog(item: Department): void {
    const dialogData: ConfirmationDialogData = {
      title: 'Delete Department',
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
        this.departmentService.delete(item.id!).subscribe({
          next: () => {
            this.departments = this.departments.filter(
              (attr) => attr.id !== item.id
            );
            this.alertService.showAlert(
              'success',
              `${item.name} deleted successfully`
            );
          },
          error: (error) => {
            const errorMessage =
              error.error.errors?.[0] || `Failed to delete ${item.name}`; // Use the first error or fallback message
            this.alertService.showAlert('danger', errorMessage);
          },
        });
      }
    });
  }

  createFormControls(item?: Department) {
    const controls: Record<string, any> = {};

    this.departmentFields.forEach((field: any) => {
      const fieldName = field.name as keyof Department;
      controls[fieldName] = [
        item ? item[fieldName] : '',
        field['validators'] || [], // Access 'validators' through an index signature
      ];
    });

    return controls;
  }
}
