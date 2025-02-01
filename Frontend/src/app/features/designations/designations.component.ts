import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Designation, Field } from './models/designations.model';
import { DesignationService } from '../../core/services/designation-service';
import { AlertService } from '../../shared/alert/alert.service';
import { MatDialog } from '@angular/material/dialog';
import { DialogFormComponent } from '../../shared/components/dialog-form/dialog-form.component';
import { ConfirmationDialogData } from '../../shared/services/utility.service';
import { ConfirmationDialogComponent } from '../../shared/components/confirmation-dialog/confirmation-dialog.component';

@Component({
  selector: 'app-designations',
  standalone: false,
  
  templateUrl: './designations.component.html',
  styleUrl: './designations.component.scss'
})
export class DesignationsComponent implements OnInit {
  title='Designation List';
  entityName='Designation';
  designationForm: FormGroup;
  designations: Designation[] = [];
  designationFields: any[] = [];
  columns = [
    { field: 'name', header: 'Name', width: '30%' },
    { field: 'description', header: 'Description', width: 'auto' },
    // { field: 'active', header: 'Active', type: "checkbox", width: 'auto' },
  ];

  constructor(
    private designationService: DesignationService,
    private alertService: AlertService,
    private fb: FormBuilder,
    private dialog: MatDialog,
    private cdr: ChangeDetectorRef // Add ChangeDetectorRef here
  ) {
    this.designationForm = this.fb.group({});
    this.generateFormFields();    
  }

  generateFormFields(){
    this.designationFields = [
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
    this.designationService.getAll().subscribe({
      next: (data: Designation[]) => {
        this.designations = data;
      },
      error: (error: any) => {
        this.alertService.showAlert('danger', error.error.errors?.[0]);
      },
    });
  }

  addNewItem() {
    let designation: Designation = {
      name: '',
      description: '',
      // active: true
    };
    this.openDialog(designation);
  }

  editItem(designation: Designation) {
    this.openDialog(designation);
  }

  deleteItem(designation: Designation) {
    this.deleteDialog(designation);
  }

  openDialog(item?: Designation) {
    const dialogRef = this.dialog.open(DialogFormComponent, {
      // width: '600px',
      // height: '500px',
      disableClose: true,
      data: {
        entityName: 'Designation',
        form: this.fb.group(this.createFormControls(item)),
        fields: this.designationFields,
      },
    });

    dialogRef.afterClosed().subscribe((result: Designation) => {
      if (result) {
        result.name = result.name?.trim();

        if (!result.id) {
          this.designationService.add(result).subscribe({
            next: (data: Designation) => {
              this.designations = [data, ...this.designations];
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
          this.designationService.update(result.id, result).subscribe({
            next: (data: Designation) => {
              const index = this.designations.findIndex(
                (category) => category.id === result.id
              );
              if (index !== -1) {
                this.designations = [
                  ...this.designations.slice(0, index),
                  { ...data },
                  ...this.designations.slice(index + 1),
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

  deleteDialog(item: Designation): void {
    const dialogData: ConfirmationDialogData = {
      title: 'Delete Designation',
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
        this.designationService.delete(item.id!).subscribe({
          next: () => {
            this.designations = this.designations.filter(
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

  createFormControls(item?: Designation) {
    const controls: Record<string, any> = {};

    this.designationFields.forEach((field: any) => {
      const fieldName = field.name as keyof Designation;
      controls[fieldName] = [
        item ? item[fieldName] : '',
        field['validators'] || [], // Access 'validators' through an index signature
      ];
    });

    return controls;
  }
}
