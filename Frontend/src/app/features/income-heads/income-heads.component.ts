import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Field, IncomeHead } from './models/incomeHead.model';
import { IncomeHeadService } from '../../core/services/income-head-service';
import { AlertService } from '../../shared/alert/alert.service';
import { MatDialog } from '@angular/material/dialog';
import { DialogFormComponent } from '../../shared/components/dialog-form/dialog-form.component';
import { ConfirmationDialogData } from '../../shared/services/utility.service';
import { ConfirmationDialogComponent } from '../../shared/components/confirmation-dialog/confirmation-dialog.component';

@Component({
  selector: 'app-income-heads',
  standalone: false,
  
  templateUrl: './income-heads.component.html',
  styleUrl: './income-heads.component.scss'
})
export class IncomeHeadsComponent implements OnInit {
  title='Income Heads';
  entityName='Income Head';
  incomeHeadForm: FormGroup;
  incomeHeads: IncomeHead[] = [];
  incomeHeadFields: any[] = [];
  columns = [
    { field: 'name', header: 'Name', width: '30%' },
    { field: 'description', header: 'Description', width: 'auto' },
    { field: 'active', header: 'Active', type: "checkbox", width: 'auto' },
  ];

  constructor(
    private incomeHeadService: IncomeHeadService,
    private alertService: AlertService,
    private fb: FormBuilder,
    private dialog: MatDialog,
    private cdr: ChangeDetectorRef // Add ChangeDetectorRef here
  ) {
    this.incomeHeadForm = this.fb.group({});
    this.generateFormFields();    
  }

  generateFormFields(){
    this.incomeHeadFields = [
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
    this.incomeHeadService.getAll().subscribe({
      next: (data: IncomeHead[]) => {
        this.incomeHeads = data;
      },
      error: (error) => {
        this.alertService.showAlert('danger', error.error.errors?.[0]);
      },
    });
  }

  addNewItem() {
    let incomeHead: IncomeHead = {
      name: '',
      description: '',
      active: true
    };
    this.openDialog(incomeHead);
  }

  editItem(incomeHead: IncomeHead) {
    this.openDialog(incomeHead);
  }

  deleteItem(incomeHead: IncomeHead) {
    this.deleteDialog(incomeHead);
  }

  openDialog(item?: IncomeHead) {
    const dialogRef = this.dialog.open(DialogFormComponent, {
      // width: '600px',
      // height: '500px',
      disableClose: true,
      data: {
        entityName: 'IncomeHead',
        form: this.fb.group(this.createFormControls(item)),
        fields: this.incomeHeadFields,
      },
    });

    dialogRef.afterClosed().subscribe((result: IncomeHead) => {
      if (result) {
        result.name = result.name?.trim();

        if (!result.id) {
          this.incomeHeadService.add(result).subscribe({
            next: (data: IncomeHead) => {
              this.incomeHeads = [data, ...this.incomeHeads];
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
          this.incomeHeadService.update(result.id, result).subscribe({
            next: (data: IncomeHead) => {
              const index = this.incomeHeads.findIndex(
                (category) => category.id === result.id
              );
              if (index !== -1) {
                this.incomeHeads = [
                  ...this.incomeHeads.slice(0, index),
                  { ...data },
                  ...this.incomeHeads.slice(index + 1),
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

  deleteDialog(item: IncomeHead): void {
    const dialogData: ConfirmationDialogData = {
      title: 'Delete IncomeHead',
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
        this.incomeHeadService.delete(item.id!).subscribe({
          next: () => {
            this.incomeHeads = this.incomeHeads.filter(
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

  createFormControls(item?: IncomeHead) {
    const controls: Record<string, any> = {};

    this.incomeHeadFields.forEach((field: Field) => {
      const fieldName = field.name as keyof IncomeHead;
      controls[fieldName] = [
        item ? item[fieldName] : '',
        field['validators'] || [], // Access 'validators' through an index signature
      ];
    });

    return controls;
  }
}
