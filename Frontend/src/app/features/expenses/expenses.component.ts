import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlertService } from '../../shared/alert/alert.service';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmationDialogComponent } from '../../shared/components/confirmation-dialog/confirmation-dialog.component';
import { ConfirmationDialogData } from '../../shared/services/utility.service';
import { DialogFormComponent } from '../../shared/components/dialog-form/dialog-form.component';
import { Field, Expense } from './models/expense.model';
import { ExpenseService } from '../../core/services/expense-service';
import { PaymentMethodService } from '../../core/services/paymentMethod-service';
import { ExpenseHeadService } from '../../core/services/expense-head-service';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-expenses',
  standalone: false,

  templateUrl: './expenses.component.html',
  styleUrl: './expenses.component.scss',
})
export class ExpensesComponent implements OnInit {
  title = 'Expenses';
  entityName = 'Expense';
  expenseForm: FormGroup;
  expenses: Expense[] = [];
  expenseFields: any[] = [];
  paymentMethods: any[] = [];
  expenseHeads: any[] = [];

  columns = [
    { field: 'amount', header: 'Amount', width: '15%' },
    { field: 'date', header: 'Date', width: 'auto' },
    { field: 'description', header: 'Description', width: 'auto' },
    { field: 'head', header: 'Head', width: 'auto' }, // Added head
    { field: 'paymentMethodName', header: 'Payment Method', width: 'auto' }, // Added paymentMethodName
  ];

  constructor(
    private expenseService: ExpenseService,
    private paymentMethodService: PaymentMethodService,
    private expenseHeadService: ExpenseHeadService,
    private alertService: AlertService,
    private fb: FormBuilder,
    private dialog: MatDialog,
    private cdr: ChangeDetectorRef // Add ChangeDetectorRef here
  ) {
    this.expenseForm = this.fb.group({});
  }

  // generateFormFields() {
  //   this.expenseFields = [
  //     { name: 'id', label: 'ID', type: 'hidden' },
  //     {
  //       name: 'name',
  //       label: 'Name',
  //       type: 'text',
  //       validators: [Validators.required],
  //     },
  //     {
  //       name: 'amount',
  //       label: 'Amount',
  //       type: 'number',
  //       validators: [Validators.required, Validators.min(0.01)],
  //       errorMessages: { required: 'Amount is required', min: 'Amount must be greater than 0' },
  //     },
  //     {
  //       name: 'date',
  //       label: 'Date',
  //       type: 'date',
  //       validators: [Validators.required],
  //       errorMessages: { required: 'Date is required' },
  //     },
  //     {
  //       name: 'headId',
  //       label: 'Expense Head',
  //       type: 'select',
  //       options: this.expenseHeads,
  //       validators: [Validators.required],
  //       errorMessages: { required: 'Expense Head is required' },
  //     },
  //     {
  //       name: 'paymentMethodId',
  //       label: 'Payment Method',
  //       type: 'select',
  //       options: this.paymentMethods,
  //       validators: [Validators.required],
  //       errorMessages: { required: 'Payment Method is required' },
  //     },
  //     {
  //       name: 'description',
  //       label: 'Description',
  //       type: 'textarea',
  //       validators: [],
  //     },
  //   ];
  // }

  generateFormFields() {
    this.expenseFields = [
      { name: 'id', label: 'ID', type: 'hidden' },
      {
        name: 'name',
        label: 'Name',
        type: 'text',
        validators: [Validators.required, Validators.maxLength(50), Validators.minLength(3)],
        errorMessages: { maxlength: 'Max length is 50 characters', minlength: 'Min length is 3 characters' },
      },
      {
        name: 'amount',
        label: 'Amount',
        type: 'number',
        validators: [Validators.required, Validators.min(0.01)],
        errorMessages: { required: 'Amount is required', min: 'Amount must be greater than 0' },
      },
      {
        name: 'date',
        label: 'Date',
        type: 'date',
        validators: [Validators.required],
        errorMessages: { required: 'Date is required' },
      },
      {
        name: 'time',
        label: 'Time',
        type: 'time',
        validators: [Validators.required],
        errorMessages: { required: 'Time is required' },
      },
      {
        name: 'paymentMethodId',
        label: 'Payment Method',
        type: 'select',
        options: [
          { id: '1', name: 'Credit Card' },
          { id: '2', name: 'Cash' },
          { id: '3', name: 'Bank Transfer' },
        ],
        validators: [Validators.required],
        errorMessages: { required: 'Payment Method is required' },
      },
      {
        name: 'description',
        label: 'Description',
        type: 'textarea',
        validators: [],
      },
      {
        name: 'isRecurring',
        label: 'Is Recurring',
        type: 'checkbox',
      },
      {
        name: 'category',
        label: 'Category',
        type: 'radio',
        options: [
          { id: 'food', name: 'Food' },
          { id: 'transport', name: 'Transport' },
          { id: 'entertainment', name: 'Entertainment' },
        ],
        validators: [Validators.required],
        errorMessages: { required: 'Category is required' },
      },
      {
        name: 'fileUpload',
        label: 'Upload File',
        type: 'file',
        validators: [],
      },
      {
        name: 'email',
        label: 'Email',
        type: 'text',
        validators: [Validators.required, Validators.email],
        errorMessages: { required: 'Email is required', email: 'Email is not valid' },
      },
      {
        name: 'password',
        label: 'Password',
        type: 'text',
        validators: [Validators.required, Validators.minLength(6)],
        errorMessages: { required: 'Password is required', minlength: 'Password must be at least 6 characters long' },
      },
      {
        name: 'dateTime',
        label: 'Date & Time',
        type: 'datetime',
        validators: [Validators.required],
        errorMessages: { required: 'Date & Time is required' },
      },
    ];
  }
  
  ngOnInit(): void {
    this.generateFormFields();
    this.loadInitialData();
  }

  loadInitialData() {
    forkJoin({
      expenses: this.expenseService.getAll(),
      expenseHeads: this.expenseHeadService.getExpenseHeadsByActive(true),
      paymentMethods: this.paymentMethodService.getPaymentMethodsByActive(true),
    }).subscribe({
      next: (responses) => {
        this.expenses = responses.expenses;
       
        this.expenseHeads = responses.expenseHeads.map((head: any) => ({
          id: head.id,
          name: head.name,
        }));
  
        this.paymentMethods = responses.paymentMethods.map((method: any) => ({
          id: method.id,
          name: method.name,
        }));
       
        this.generateFormFields();
      },
      error: (error) => {
        this.alertService.showAlert('danger', error.error.errors?.[0]);
      },
    });
  }

  getAll() {
    this.expenseService.getAll().subscribe({
      next: (data: Expense[]) => {
        this.expenses = data;
      },
      error: (error: any) => {
        this.alertService.showAlert('danger', error.error.errors?.[0]);
      },
    });
  }

  getExpensesByActive(active: boolean) {
    this.expenseHeadService.getExpenseHeadsByActive(active).subscribe({
      next: (data: any) => {
        this.expenseHeads = data.map((head:any) => ({ id: head.id, label: head.name }));
      },
      error: (error: any) => {
        this.alertService.showAlert('danger', error.error.errors?.[0]);
      },
    });
  }

  getPaymentMethodsByActive(active: boolean) {
    this.paymentMethodService.getPaymentMethodsByActive(active).subscribe({
      next: (data: any) => {
        this.paymentMethods = data.map((head:any) => ({ id: head.id, label: head.name }));
      },
      error: (error: any) => {
        this.alertService.showAlert('danger', error.error.errors?.[0]);
      },
    });
  }

  addNewItem() {
    let expense: Expense = {
      amount: 0,
      date: new Date().toISOString(),
      headId: 0,
      paymentMethodId: 0,
      description: '',
    };
    this.openDialog(expense);
  }

  editItem(expense: Expense) {
    this.openDialog(expense);
  }

  deleteItem(expense: Expense) {
    this.deleteDialog(expense);
  }

  // openDialog(item: Expense) {
  //   const dialogRef = this.dialog.open(DialogFormComponent, {
  //     width: '600px',
  //     height: '6500px',
  //     disableClose: true,
  //     data: {
  //       entityName: 'Expense',
  //       form: this.fb.group(
  //         this.createFormControls({
  //           ...item,
  //         })
  //       ),
  //       fields: this.expenseFields,
  //     },
  //   });

  //   dialogRef.afterClosed().subscribe((result: Expense) => {
  //     if (result) {
  //       if (!result.id) {
  //         this.expenseService.add(result).subscribe({
  //           next: (data: Expense) => {
  //             this.expenses = [data, ...this.expenses];
  //             this.alertService.showAlert(
  //               'success',
  //               `Record added succesfully`
  //             );
  //           },
  //           error: (error: any) => {
  //             this.alertService.showAlert('danger', error.error.errors?.[0]);
  //           },
  //         });
  //       } else {
  //         this.expenseService.update(result.id, result).subscribe({
  //           next: (data: Expense) => {
  //             const index = this.expenses.findIndex(
  //               (category) => category.id === result.id
  //             );
  //             if (index !== -1) {
  //               this.expenses = [
  //                 ...this.expenses.slice(0, index),
  //                 { ...data },
  //                 ...this.expenses.slice(index + 1),
  //               ];
  //             }
  //             this.alertService.showAlert(
  //               'success',
  //               `Record updated successfully`
  //             );
  //           },
  //           error: (error: any) => {
  //             this.alertService.showAlert('danger', error.error.errors?.[0]);
  //           },
  //         });
  //       }
  //     }
  //   });
  // }
  openDialog(item: any) {
    const dialogRef = this.dialog.open(DialogFormComponent, {
      width: '600px',
      height: '600px',
      disableClose: true,
      data: {
        entityName: 'Expense',
        form: this.fb.group(this.createFormControls(item)),
        fields: this.expenseFields,
      },
    });
  }
  
  deleteDialog(item: Expense): void {
    const dialogData: ConfirmationDialogData = {
      title: 'Delete Expense',
      message: `Are you sure you want to delete ${item.amount}?`,
      confirmButtonText: 'Delete',
      cancelButtonText: 'Cancel',
    };

    const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
      width: '400px',
      data: dialogData,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.expenseService.delete(item.id!).subscribe({
          next: () => {
            this.expenses = this.expenses.filter((attr) => attr.id !== item.id);
            this.alertService.showAlert(
              'success',
              `${item.amount} deleted successfully`
            );
          },
          error: (error: any) => {
            const errorMessage =
              error.error.errors?.[0] || `Failed to delete ${item.amount}`; // Use the first error or fallback message
            this.alertService.showAlert('danger', errorMessage);
          },
        });
      }
    });
  }

  // createFormControls(item?: Expense) {
  //   const controls: Record<string, any> = {};

  //   this.expenseFields.forEach((field: any) => {
  //     const fieldName = field.name as keyof Expense;
  //     controls[fieldName] = [
  //       item ? item[fieldName] : '',
  //       field['validators'] || [], // Access 'validators' through an index signature
  //     ];
  //   });

  //   return controls;
  // }

  createFormControls(item?: any) {
    const controls: any = {};
    this.expenseFields.forEach((field: any) => {
      controls[field.name] = [
        item ? item[field.name] : '',
        field.validators || [],
      ];
    });
    return controls;
  }
}
