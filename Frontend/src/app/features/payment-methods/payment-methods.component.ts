import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlertService } from '../../shared/alert/alert.service';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmationDialogComponent } from '../../shared/components/confirmation-dialog/confirmation-dialog.component';
import { ConfirmationDialogData } from '../../shared/services/utility.service';
import { DialogFormComponent } from '../../shared/components/dialog-form/dialog-form.component';
import { Field, PaymentMethod } from './models/paymentMethods.model';
import { PaymentMethodService } from '../../core/services/paymentMethod-service';

@Component({
  selector: 'app-payment-methods',
  standalone: false,
  templateUrl: './payment-methods.component.html',
  styleUrl: './payment-methods.component.scss'
})
export class PaymentMethodsComponent implements OnInit {
  title='Payment Methods';
  entityName='Payment Method';
  paymentMethodForm: FormGroup;
  paymentMethods: PaymentMethod[] = [];
  paymentMethodFields: any[] = [];
  columns = [
    { field: 'name', header: 'Name', width: '30%' },
    { field: 'description', header: 'Description', width: 'auto' },
    { field: 'active', header: 'Active', type: "checkbox", width: 'auto' },
  ];

  constructor(
    private paymentMethodService: PaymentMethodService,
    private alertService: AlertService,
    private fb: FormBuilder,
    private dialog: MatDialog,
    private cdr: ChangeDetectorRef // Add ChangeDetectorRef here
  ) {
    this.paymentMethodForm = this.fb.group({});
    this.generateFormFields();    
  }

  generateFormFields(){
    this.paymentMethodFields = [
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
    this.paymentMethodService.getAll().subscribe({
      next: (data: PaymentMethod[]) => {
        this.paymentMethods = data;
      },
      error: (error) => {
        this.alertService.showAlert('danger', error.error.errors?.[0]);
      },
    });
  }

  addNewItem() {
    let paymentMethod: PaymentMethod = {
      name: '',
      description: '',
      active: true
    };
    this.openDialog(paymentMethod);
  }

  editItem(paymentMethod: PaymentMethod) {
    this.openDialog(paymentMethod);
  }

  deleteItem(paymentMethod: PaymentMethod) {
    this.deleteDialog(paymentMethod);
  }

  openDialog(item?: PaymentMethod) {
    const dialogRef = this.dialog.open(DialogFormComponent, {
      // width: '600px',
      // height: '500px',
      disableClose: true,
      data: {
        entityName: 'PaymentMethod',
        form: this.fb.group(this.createFormControls(item)),
        fields: this.paymentMethodFields,
      },
    });

    dialogRef.afterClosed().subscribe((result: PaymentMethod) => {
      if (result) {
        result.name = result.name?.trim();

        if (!result.id) {
          this.paymentMethodService.add(result).subscribe({
            next: (data: PaymentMethod) => {
              this.paymentMethods = [data, ...this.paymentMethods];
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
          this.paymentMethodService.update(result.id, result).subscribe({
            next: (data: PaymentMethod) => {
              const index = this.paymentMethods.findIndex(
                (category) => category.id === result.id
              );
              if (index !== -1) {
                this.paymentMethods = [
                  ...this.paymentMethods.slice(0, index),
                  { ...data },
                  ...this.paymentMethods.slice(index + 1),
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

  deleteDialog(item: PaymentMethod): void {
    const dialogData: ConfirmationDialogData = {
      title: 'Delete PaymentMethod',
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
        this.paymentMethodService.delete(item.id!).subscribe({
          next: () => {
            this.paymentMethods = this.paymentMethods.filter(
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

  createFormControls(item?: PaymentMethod) {
    const controls: Record<string, any> = {};

    this.paymentMethodFields.forEach((field: Field) => {
      const fieldName = field.name as keyof PaymentMethod;
      controls[fieldName] = [
        item ? item[fieldName] : '',
        field['validators'] || [], // Access 'validators' through an index signature
      ];
    });

    return controls;
  }
}
