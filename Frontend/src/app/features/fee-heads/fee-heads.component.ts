import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ConfirmationDialogData } from '../../shared/services/utility.service';
import { ConfirmationDialogComponent } from '../../shared/components/confirmation-dialog/confirmation-dialog.component';
import { DialogFormComponent } from '../../shared/components/dialog-form/dialog-form.component';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { AlertService } from '../../shared/alert/alert.service';
import { FeeHead } from './models/fee-head.model';
import { FeeHeadsService } from '../../core/services/fee-head-service';

@Component({
  selector: 'app-fee-heads',
  standalone: false,
  
  templateUrl: './fee-heads.component.html',
  styleUrl: './fee-heads.component.scss'
})
export class FeeHeadsComponent implements OnInit {
  title='Fee List';
  entityName='Fee';
  feeHeadsForm: FormGroup;
  feeHeads: FeeHead[] = [];
  feeHeadsFields: any[] = [];
  columns = [
    { field: 'name', header: 'Name', width: '30%' },
    { field: 'description', header: 'Description', width: 'auto' },
    // { field: 'active', header: 'Active', type: "checkbox", width: 'auto' },
  ];

  constructor(
    private feeHeadsService: FeeHeadsService,
    private alertService: AlertService,
    private fb: FormBuilder,
    private dialog: MatDialog,
    private cdr: ChangeDetectorRef // Add ChangeDetectorRef here
  ) {
    this.feeHeadsForm = this.fb.group({});
    this.generateFormFields();    
  }

  generateFormFields(){
    this.feeHeadsFields = [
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
    this.feeHeadsService.getAll().subscribe({
      next: (data: FeeHead[]) => {
        this.feeHeads = data;
      },
      error: (error: any) => {
        this.alertService.showAlert('danger', error.error.errors?.[0]);
      },
    });
  }

  addNewItem() {
    let feeHeads: FeeHead = {
      name: '',
      description: '',
      // active: true
    };
    this.openDialog(feeHeads);
  }

  editItem(feeHeads: FeeHead) {
    this.openDialog(feeHeads);
  }

  deleteItem(feeHeads: FeeHead) {
    this.deleteDialog(feeHeads);
  }

  openDialog(item?: FeeHead): void {
    const dialogRef = this.dialog.open(DialogFormComponent, {
      // width: '600px',
      // height: '500px',
      disableClose: true,
      data: {
        entityName: 'FeeHeads',
        form: this.fb.group(this.createFormControls(item)),
        fields: this.feeHeadsFields,
      },
    });

    dialogRef.afterClosed().subscribe((result: FeeHead) => {
      if (result) {
        result.name = result.name?.trim();

        if (!result.id) {
          this.feeHeadsService.add(result).subscribe({
            next: (data: FeeHead) => {
              this.feeHeads = [data, ...this.feeHeads];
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
          this.feeHeadsService.update(result.id, result).subscribe({
            next: (data: FeeHead) => {
              const index = this.feeHeads.findIndex(
                (category) => category.id === result.id
              );
              if (index !== -1) {
                this.feeHeads = [
                  ...this.feeHeads.slice(0, index),
                  { ...data },
                  ...this.feeHeads.slice(index + 1),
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

  deleteDialog(item: FeeHead): void {
    const dialogData: ConfirmationDialogData = {
      title: 'Delete FeeHeads',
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
        this.feeHeadsService.delete(item.id!).subscribe({
          next: () => {
            this.feeHeads = this.feeHeads.filter(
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

  createFormControls(item?: FeeHead) {
    const controls: Record<string, any> = {};

    this.feeHeadsFields.forEach((field: any) => {
      const fieldName = field.name as keyof FeeHead;
      controls[fieldName] = [
        item ? item[fieldName] : '',
        field['validators'] || [], // Access 'validators' through an index signature
      ];
    });

    return controls;
  }
}
