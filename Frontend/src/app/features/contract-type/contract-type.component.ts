import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlertService } from '../../shared/alert/alert.service';
import { MatDialog } from '@angular/material/dialog';
import { DialogFormComponent } from '../../shared/components/dialog-form/dialog-form.component';
import { ConfirmationDialogData } from '../../shared/services/utility.service';
import { ConfirmationDialogComponent } from '../../shared/components/confirmation-dialog/confirmation-dialog.component';
import { ContractTypesService } from '../../core/services/contract-type-service';
import { ContractTypes } from './models/contract-types.model';


@Component({
  selector: 'app-contract-type',
  standalone: false,
  
  templateUrl: './contract-type.component.html',
  styleUrl: './contract-type.component.scss'
})
export class ContractTypeComponent implements OnInit {
  title='Contract Type List';
  entityName='Leave Type';
  contractTypesForm: FormGroup;
  contractTypes: ContractTypes[] = [];
  contractTypesFields: any[] = [];
  columns = [
    { field: 'name', header: 'Name', width: '30%' },
    { field: 'description', header: 'Description', width: 'auto' },
    // { field: 'active', header: 'Active', type: "checkbox", width: 'auto' },
  ];

  constructor(
    private contractTypesService: ContractTypesService,
    private alertService: AlertService,
    private fb: FormBuilder,
    private dialog: MatDialog,
    private cdr: ChangeDetectorRef // Add ChangeDetectorRef here
  ) {
    this.contractTypesForm = this.fb.group({});
    this.generateFormFields();    
  }

  generateFormFields(){
    this.contractTypesFields = [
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
    this.contractTypesService.getAll().subscribe({
      next: (data: ContractTypes[]) => {
        this.contractTypes = data;
      },
      error: (error: any) => {
        this.alertService.showAlert('danger', error.error.errors?.[0]);
      },
    });
  }

  addNewItem() {
    let contractTypes: ContractTypes = {
      name: '',
      description: '',
      // active: true
    };
    this.openDialog(contractTypes);
  }

  editItem(contractTypes: ContractTypes) {
    this.openDialog(contractTypes);
  }

  deleteItem(contractTypes: ContractTypes) {
    this.deleteDialog(contractTypes);
  }

  openDialog(item?: ContractTypes) {
    const dialogRef = this.dialog.open(DialogFormComponent, {
      // width: '600px',
      // height: '500px',
      disableClose: true,
      data: {
        entityName: 'ContractTypes',
        form: this.fb.group(this.createFormControls(item)),
        fields: this.contractTypesFields,
      },
    });

    dialogRef.afterClosed().subscribe((result: ContractTypes) => {
      if (result) {
        result.name = result.name?.trim();

        if (!result.id) {
          this.contractTypesService.add(result).subscribe({
            next: (data: ContractTypes) => {
              this.contractTypes = [data, ...this.contractTypes];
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
          this.contractTypesService.update(result.id, result).subscribe({
            next: (data: ContractTypes) => {
              const index = this.contractTypes.findIndex(
                (item) => item.id === result.id
              );
              if (index !== -1) {
                this.contractTypes = [
                  ...this.contractTypes.slice(0, index),
                  { ...data },
                  ...this.contractTypes.slice(index + 1),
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

  deleteDialog(item: ContractTypes): void {
    const dialogData: ConfirmationDialogData = {
      title: 'Delete ContractTypes',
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
        this.contractTypesService.delete(item.id!).subscribe({
          next: () => {
            this.contractTypes = this.contractTypes.filter(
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

  createFormControls(item?: ContractTypes) {
    const controls: Record<string, any> = {};

    this.contractTypesFields.forEach((field: any) => {
      const fieldName = field.name as keyof ContractTypes;
      controls[fieldName] = [
        item ? item[fieldName] : '',
        field['validators'] || [], // Access 'validators' through an index signature
      ];
    });

    return controls;
  }
}
