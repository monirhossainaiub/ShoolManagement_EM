import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlertService } from '../../shared/alert/alert.service';
import { MatDialog } from '@angular/material/dialog';
import { DialogFormComponent } from '../../shared/components/dialog-form/dialog-form.component';
import { ConfirmationDialogData } from '../../shared/services/utility.service';
import { ConfirmationDialogComponent } from '../../shared/components/confirmation-dialog/confirmation-dialog.component';
import { ExpenseHead, Field } from './models/expense-head.model';
import { ExpenseHeadService } from '../../core/services/expense-head-service';


@Component({
  selector: 'app-expense-heads',
  standalone: false,
  templateUrl: './expense-heads.component.html',
  styleUrl: './expense-heads.component.scss'
})
export class ExpenseHeadsComponent implements OnInit {
  title='Expense Heads';
  entityName='Expense Head';
  expenseHeadForm: FormGroup;
  expenseHeads: ExpenseHead[] = [];
  expenseHeadFields: any[] = [];
  columns = [
    { field: 'name', header: 'Name', width: '30%' },
    { field: 'description', header: 'Description', width: 'auto' },
    { field: 'active', header: 'Active', type: "checkbox", width: 'auto' },
  ];

  constructor(
    private expenseHeadService: ExpenseHeadService,
    private alertService: AlertService,
    private fb: FormBuilder,
    private dialog: MatDialog,
    private cdr: ChangeDetectorRef // Add ChangeDetectorRef here
  ) {
    this.expenseHeadForm = this.fb.group({});
    this.generateFormFields();    
  }

  generateFormFields(){
    this.expenseHeadFields = [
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
    this.expenseHeadService.getAll().subscribe({
      next: (data: ExpenseHead[]) => {
        this.expenseHeads = data;
      },
      error: (error) => {
        this.alertService.showAlert('danger', error.error.errors?.[0]);
      },
    });
  }

  addNewItem() {
    let expenseHead: ExpenseHead = {
      name: '',
      description: '',
      active: true
    };
    this.openDialog(expenseHead);
  }

  editItem(expenseHead: ExpenseHead) {
    this.openDialog(expenseHead);
  }

  deleteItem(expenseHead: ExpenseHead) {
    this.deleteDialog(expenseHead);
  }

  openDialog(item?: ExpenseHead) {
    const dialogRef = this.dialog.open(DialogFormComponent, {
      // width: '600px',
      // height: '500px',
      disableClose: true,
      data: {
        entityName: 'ExpenseHead',
        form: this.fb.group(this.createFormControls(item)),
        fields: this.expenseHeadFields,
      },
    });

    dialogRef.afterClosed().subscribe((result: ExpenseHead) => {
      if (result) {
        result.name = result.name?.trim();

        if (!result.id) {
          this.expenseHeadService.add(result).subscribe({
            next: (data: ExpenseHead) => {
              this.expenseHeads = [data, ...this.expenseHeads];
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
          this.expenseHeadService.update(result.id, result).subscribe({
            next: (data: ExpenseHead) => {
              const index = this.expenseHeads.findIndex(
                (category) => category.id === result.id
              );
              if (index !== -1) {
                this.expenseHeads = [
                  ...this.expenseHeads.slice(0, index),
                  { ...data },
                  ...this.expenseHeads.slice(index + 1),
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

  deleteDialog(item: ExpenseHead): void {
    const dialogData: ConfirmationDialogData = {
      title: 'Delete ExpenseHead',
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
        this.expenseHeadService.delete(item.id!).subscribe({
          next: () => {
            this.expenseHeads = this.expenseHeads.filter(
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

  createFormControls(item?: ExpenseHead) {
    const controls: Record<string, any> = {};

    this.expenseHeadFields.forEach((field: Field) => {
      const fieldName = field.name as keyof ExpenseHead;
      controls[fieldName] = [
        item ? item[fieldName] : '',
        field['validators'] || [], // Access 'validators' through an index signature
      ];
    });

    return controls;
  }
}

