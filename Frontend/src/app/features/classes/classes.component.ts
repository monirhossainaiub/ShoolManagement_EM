import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Field, Classm } from './models/class';
import { AlertService } from '../../shared/alert/alert.service';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmationDialogComponent } from '../../shared/components/confirmation-dialog/confirmation-dialog.component';
import { ConfirmationDialogData } from '../../shared/services/utility.service';
import { DialogFormComponent } from '../../shared/components/dialog-form/dialog-form.component';
import { ClassService } from '../../core/services/class-service';

@Component({
    selector: 'app-classes',
    templateUrl: './classes.component.html',
    styleUrl: './classes.component.scss',
    standalone: false
})
export class ClassesComponent implements OnInit {
  title='Classes';
  entityName='Class';
  classForm: FormGroup;
  classes: Classm[] = [];
  classFields: any[] = [];
  columns = [
    { field: 'name', header: 'Name', width: '30%' },
    { field: 'description', header: 'Description', width: 'auto' },
  ];

  constructor(
    private classService: ClassService,
    private alertService: AlertService,
    private fb: FormBuilder,
    private dialog: MatDialog,
    private cdr: ChangeDetectorRef // Add ChangeDetectorRef here
  ) {
    this.classForm = this.fb.group({});
    this.classFields = [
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
      }
    ];
  }

  ngOnInit(): void {
    this.getAll();
  }

  getAll() {
    this.classService.getAll().subscribe({
      next: (data: Classm[]) => {
        this.classes = data;
      },
      error: (error) => {
        console.log(error)
        this.alertService.showAlert('danger', error.error.errors?.[0]);
      },
    });
  }

  addNewItem() {
    let group: Classm = {
      name: '',
      description: ''
    };
    this.openDialog(group);
  }

  editItem(group: Classm) {
    this.openDialog(group);
  }

  deleteItem(group: Classm) {
    this.deleteDialog(group);
  }

  openDialog(item?: Classm) {
    const dialogRef = this.dialog.open(DialogFormComponent, {
      // width: '600px',
      // height: '500px',
      disableClose: true,
      data: {
        entityName: 'Class',
        form: this.fb.group(this.createFormControls(item)),
        fields: this.classFields,
      },
    });

    dialogRef.afterClosed().subscribe((result: Classm) => {
      if (result) {
        result.name = result.name?.trim();

        if (!result.id) {
          this.classService.add(result).subscribe({
            next: (data: Classm) => {
              this.classes = [data, ...this.classes];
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
          this.classService.update(result.id, result).subscribe({
            next: (data: Classm) => {
              const index = this.classes.findIndex(
                (category) => category.id === result.id
              );
              if (index !== -1) {
                this.classes = [
                  ...this.classes.slice(0, index),
                  { ...data },
                  ...this.classes.slice(index + 1),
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

  deleteDialog(item: Classm): void {
    const dialogData: ConfirmationDialogData = {
      title: 'Delete Class',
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
        this.classService.delete(item.id!).subscribe({
          next: () => {
            this.classes = this.classes.filter(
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

  createFormControls(item?: Classm) {
    const controls: Record<string, any> = {};

    this.classFields.forEach((field: Field) => {
      const fieldName = field.name as keyof Classm;
      controls[fieldName] = [
        item ? item[fieldName] : '',
        field['validators'] || [], // Access 'validators' through an index signature
      ];
    });

    return controls;
  }
}
