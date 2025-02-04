import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ConfirmationDialogData } from '../../shared/services/utility.service';
import { ConfirmationDialogComponent } from '../../shared/components/confirmation-dialog/confirmation-dialog.component';
import { DialogFormComponent } from '../../shared/components/dialog-form/dialog-form.component';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { AlertService } from '../../shared/alert/alert.service';
import { HostelType } from './models/hostel-types.model';
import { HostelTypesService } from '../../core/services/hostel-type-service';

@Component({
  selector: 'app-hostel-types',
  standalone: false,
  
  templateUrl: './hostel-types.component.html',
  styleUrl: './hostel-types.component.scss'
})
export class HostelTypesComponent implements OnInit {
  title='Hostel Type List';
  entityName='Hostel Type';
  hostelTypesForm: FormGroup;
  hostelTypes: HostelType[] = [];
  hostelTypesFields: any[] = [];
  columns = [
    { field: 'name', header: 'Name', width: '30%' },
    { field: 'description', header: 'Description', width: 'auto' },
    // { field: 'active', header: 'Active', type: "checkbox", width: 'auto' },
  ];

  constructor(
    private hostelTypesService: HostelTypesService,
    private alertService: AlertService,
    private fb: FormBuilder,
    private dialog: MatDialog,
    private cdr: ChangeDetectorRef // Add ChangeDetectorRef here
  ) {
    this.hostelTypesForm = this.fb.group({});
    this.generateFormFields();    
  }

  generateFormFields(){
    this.hostelTypesFields = [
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
    this.hostelTypesService.getAll().subscribe({
      next: (data: HostelType[]) => {
        this.hostelTypes = data;
      },
      error: (error: any) => {
        this.alertService.showAlert('danger', error.error.errors?.[0]);
      },
    });
  }

  addNewItem() {
    let hostelTypes: HostelType = {
      name: '',
      description: '',
      // active: true
    };
    this.openDialog(hostelTypes);
  }

  editItem(hostelTypes: HostelType) {
    this.openDialog(hostelTypes);
  }

  deleteItem(hostelTypes: HostelType) {
    this.deleteDialog(hostelTypes);
  }

  openDialog(item?: HostelType): void {
    const dialogRef = this.dialog.open(DialogFormComponent, {
      // width: '600px',
      // height: '500px',
      disableClose: true,
      data: {
        entityName: 'HostelTypes',
        form: this.fb.group(this.createFormControls(item)),
        fields: this.hostelTypesFields,
      },
    });

    dialogRef.afterClosed().subscribe((result: HostelType) => {
      if (result) {
        result.name = result.name?.trim();

        if (!result.id) {
          this.hostelTypesService.add(result).subscribe({
            next: (data: HostelType) => {
              this.hostelTypes = [data, ...this.hostelTypes];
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
          this.hostelTypesService.update(result.id, result).subscribe({
            next: (data: HostelType) => {
              const index = this.hostelTypes.findIndex(
                (category) => category.id === result.id
              );
              if (index !== -1) {
                this.hostelTypes = [
                  ...this.hostelTypes.slice(0, index),
                  { ...data },
                  ...this.hostelTypes.slice(index + 1),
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

  deleteDialog(item: HostelType): void {
    const dialogData: ConfirmationDialogData = {
      title: 'Delete HostelTypes',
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
        this.hostelTypesService.delete(item.id!).subscribe({
          next: () => {
            this.hostelTypes = this.hostelTypes.filter(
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

  createFormControls(item?: HostelType) {
    const controls: Record<string, any> = {};

    this.hostelTypesFields.forEach((field: any) => {
      const fieldName = field.name as keyof HostelType;
      controls[fieldName] = [
        item ? item[fieldName] : '',
        field['validators'] || [], // Access 'validators' through an index signature
      ];
    });

    return controls;
  }
}
