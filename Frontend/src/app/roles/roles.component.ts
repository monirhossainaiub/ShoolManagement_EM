import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ConfirmationDialogComponent } from '../shared/components/confirmation-dialog/confirmation-dialog.component';
import { ConfirmationDialogData } from '../shared/services/utility.service';
import { DialogFormComponent } from '../shared/components/dialog-form/dialog-form.component';
import { AlertService } from '../shared/alert/alert.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Roles } from './models/role.model';
import { RolesService } from '../core/services/role-service';


@Component({
  selector: 'app-roles',
  standalone: false,
  
  templateUrl: './roles.component.html',
  styleUrl: './roles.component.scss'
})
export class RolesComponent implements OnInit {
  title='Role List';
  entityName='Role';
  rolesForm: FormGroup;
  roles: Roles[] = [];
  rolesFields: any[] = [];
  columns = [
    { field: 'name', header: 'Name', width: '30%' },
    { field: 'description', header: 'Description', width: 'auto' },
    { field: 'active', header: 'Active', type: "checkbox", width: 'auto' },
  ];

  constructor(
    private rolesService: RolesService,
    private alertService: AlertService,
    private fb: FormBuilder,
    private dialog: MatDialog,
    private cdr: ChangeDetectorRef // Add ChangeDetectorRef here
  ) {
    this.rolesForm = this.fb.group({});
    this.generateFormFields();    
  }

  generateFormFields(){
    this.rolesFields = [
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
    this.rolesService.getAll().subscribe({
      next: (data: Roles[]) => {
        this.roles = data;
      },
      error: (error: any) => {
        this.alertService.showAlert('danger', error.error.errors?.[0]);
      },
    });
  }

  addNewItem() {
    let roles: Roles = {
      name: '',
      description: '',
      active: true
    };
    this.openDialog(roles);
  }

  editItem(roles: Roles) {
    this.openDialog(roles);
  }

  deleteItem(roles: Roles) {
    this.deleteDialog(roles);
  }

  openDialog(item?: Roles) {
    const dialogRef = this.dialog.open(DialogFormComponent, {
      // width: '600px',
      // height: '500px',
      disableClose: true,
      data: {
        entityName: 'Roles',
        form: this.fb.group(this.createFormControls(item)),
        fields: this.rolesFields,
      },
    });

    dialogRef.afterClosed().subscribe((result: Roles) => {
      if (result) {
        result.name = result.name?.trim();

        if (!result.id) {
          this.rolesService.add(result).subscribe({
            next: (data: Roles) => {
              this.roles = [data, ...this.roles];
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
          this.rolesService.update(result.id, result).subscribe({
            next: (data: Roles) => {
              const index = this.roles.findIndex(
                (item) => item.id === result.id
              );
              if (index !== -1) {
                this.roles = [
                  ...this.roles.slice(0, index),
                  { ...data },
                  ...this.roles.slice(index + 1),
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

  deleteDialog(item: Roles): void {
    const dialogData: ConfirmationDialogData = {
      title: 'Delete Roles',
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
        this.rolesService.delete(item.id!).subscribe({
          next: () => {
            this.roles = this.roles.filter(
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

  createFormControls(item?: Roles) {
    const controls: Record<string, any> = {};

    this.rolesFields.forEach((field: any) => {
      const fieldName = field.name as keyof Roles;
      controls[fieldName] = [
        item ? item[fieldName] : '',
        field['validators'] || [], // Access 'validators' through an index signature
      ];
    });

    return controls;
  }
}
