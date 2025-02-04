import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HostelService } from '../../core/services/hostel-service';
import { MatDialog } from '@angular/material/dialog';
import { AlertService } from '../../shared/alert/alert.service';
import { HostelTypesService } from '../../core/services/hostel-type-service';
import { Hostel } from './models/hostels.model';
import { DialogFormComponent } from '../../shared/components/dialog-form/dialog-form.component';
import { ConfirmationDialogData } from '../../shared/services/utility.service';
import { ConfirmationDialogComponent } from '../../shared/components/confirmation-dialog/confirmation-dialog.component';

@Component({
  selector: 'app-hostels',
  standalone: false,

  templateUrl: './hostels.component.html',
  styleUrl: './hostels.component.scss',
})
export class HostelsComponent implements OnInit {
  title = 'Hostel List';
  entityName = 'Hostel';
  hostelForm: FormGroup;
  hostels: Hostel[] = [];
  hostelFields: any[] = [];
  paymentMethods: any[] = [];
  hostelTypes: any[] = [];

  columns = [
    { field: 'name', header: 'Name', width: '15%' },
    { field: 'hostelTypeName', header: 'Type', width: 'auto' },
    { field: 'capacity', header: 'Capacity', width: 'auto' },
    { field: 'address', header: 'Location', width: 'auto' },
    { field: 'description', header: 'Description', width: 'auto' },
  ];

  constructor(
    private hostelService: HostelService,
    private hostelTypeService: HostelTypesService,
    private alertService: AlertService,
    private fb: FormBuilder,
    private dialog: MatDialog,
    private cdr: ChangeDetectorRef // Add ChangeDetectorRef here
  ) {
    this.hostelForm = this.fb.group({});
  }

  generateFormFields() {
    this.hostelFields = [
      { name: 'id', label: 'ID', type: 'hidden' },
      {
        name: 'name',
        label: 'Name',
        type: 'text',
        validators: [
          Validators.required,
          Validators.maxLength(50),
          Validators.minLength(3),
        ],
        errorMessages: {
          maxlength: 'Max length is 50 characters',
          minlength: 'Min length is 3 characters',
        },
      },
      {
        name: 'typeId',
        label: 'Type',
        type: 'select',
        options: this.hostelTypes,
        validators: [Validators.required],
        errorMessages: { required: 'Type is required' },
      },
      {
        name: 'capacity',
        label: 'Capacity',
        type: 'number',
        validators: [Validators.min(1)],
        errorMessages: { min: 'Amount must be greater than 0' },
      },
      {
        name: 'address',
        label: 'Address',
        type: 'textarea',
        validators: [],
        errorMessages: {},
      },
      {
        name: 'description',
        label: 'Description',
        type: 'textarea',
        validators: [],
        errorMessages: {},
      },
    ];
  }

  ngOnInit(): void {
    this.getAll();
    this.getHostels();
  }

  getAll() {
    this.hostelService.getAll().subscribe({
      next: (data: Hostel[]) => {
        this.hostels = data;
      },
      error: (error: any) => {
        this.alertService.showAlert('danger', error.error.errors?.[0]);
      },
    });
  }

  getHostels() {
    this.hostelTypeService.getAll().subscribe({
      next: (data: any) => {
        this.hostelTypes = data.map((type: any) => ({
          id: type.id,
          name: type.name,
        }));
        this.generateFormFields();
      },
      error: (error: any) => {
        this.alertService.showAlert('danger', error.error.errors?.[0]);
      },
    });
  }

  addNewItem() {
    let hostel: Hostel = {
      name: '',
      typeId: 0,
      capacity: 0,
      address: '',
      description: '',
    };
    this.openDialog(hostel);
  }

  editItem(hostel: Hostel) {
    this.openDialog(hostel);
  }

  deleteItem(hostel: Hostel) {
    this.deleteDialog(hostel);
  }

  openDialog(item?: any) {
    const dialogRef = this.dialog.open(DialogFormComponent, {
      width: '600px',
      height: '500px',
      disableClose: true,
      data: {
        entityName: 'Designation',
        form: this.fb.group(this.createFormControls(item)),
        fields: this.hostelFields,
      },
    });

    dialogRef.afterClosed().subscribe((result: Hostel) => {
      if (result) {
        result.name = result.name?.trim();
        if (!result.id) {
          this.hostelService.add(result).subscribe({
            next: (data: Hostel) => {
              // this.hostels = [data, ...this.hostels];
              this.getAll();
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
          this.hostelService.update(result.id, result).subscribe({
            next: (data: Hostel) => {

              // const index = this.hostels.findIndex(
              //   (item) => item.id === result.id
              // );
              // if (index !== -1) {
              //   this.hostels = [
              //     ...this.hostels.slice(0, index),
              //     { ...data },
              //     ...this.hostels.slice(index + 1),
              //   ];
              // }
              this.getAll();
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

  deleteDialog(item: Hostel): void {
    const dialogData: ConfirmationDialogData = {
      title: 'Delete Hostel',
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
        this.hostelService.delete(item.id!).subscribe({
          next: () => {
            this.hostels = this.hostels.filter((attr) => attr.id !== item.id);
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

  createFormControls(item?: any) {
    const controls: any = {};
    this.hostelFields.forEach((field: any) => {
      controls[field.name] = [
        item ? item[field.name] : '',
        field.validators || [],
      ];
    });
    return controls;
  }
}
