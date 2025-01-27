import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Field, Group } from './models/group';
import { GroupService } from '../../core/services/group-service';
import { AlertService } from '../../shared/alert/alert.service';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmationDialogComponent } from '../../shared/components/confirmation-dialog/confirmation-dialog.component';
import { ConfirmationDialogData } from '../../shared/services/utility.service';
import { DialogFormComponent } from '../../shared/components/dialog-form/dialog-form.component';

@Component({
    selector: 'app-groups',
    templateUrl: './groups.component.html',
    styleUrl: './groups.component.scss',
    standalone: false
})
export class GroupsComponent implements OnInit {
  title='Groups';
  entityName='Group';
  groupForm: FormGroup;
  groups: Group[] = [];
  groupFields: any[] = [];
  columns = [
    { field: 'name', header: 'Name', width: '30%' },
    { field: 'description', header: 'Description', width: 'auto' },
  ];

  constructor(
    private groupService: GroupService,
    private alertService: AlertService,
    private fb: FormBuilder,
    private dialog: MatDialog,
    private cdr: ChangeDetectorRef // Add ChangeDetectorRef here
  ) {
    this.groupForm = this.fb.group({});
    this.groupFields = [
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
    this.groupService.getAll().subscribe({
      next: (data: Group[]) => {
        this.groups = data;
      },
      error: (error) => {
        this.alertService.showAlert('danger', error.error.errors?.[0]);
      },
    });
  }

  addNewItem() {
    let group: Group = {
      name: '',
      description: ''
    };
    this.openDialog(group);
  }

  editItem(group: Group) {
    this.openDialog(group);
  }

  deleteItem(group: Group) {
    this.deleteDialog(group);
  }

  openDialog(item?: Group) {
    const dialogRef = this.dialog.open(DialogFormComponent, {
      // width: '600px',
      // height: '500px',
      disableClose: true,
      data: {
        entityName: 'Group',
        form: this.fb.group(this.createFormControls(item)),
        fields: this.groupFields,
      },
    });

    dialogRef.afterClosed().subscribe((result: Group) => {
      if (result) {
        result.name = result.name?.trim();

        if (!result.id) {
          this.groupService.add(result).subscribe({
            next: (data: Group) => {
              this.groups = [data, ...this.groups];
              this.alertService.showAlert(
                'success',
                `${data.name} added succesfully`
              );
            },
            error: (error) => {
              console.error('Error during add:', error.error.errors?.[0]);
            },
          });
        } else {
          this.groupService.update(result.id, result).subscribe({
            next: (data: Group) => {
              const index = this.groups.findIndex(
                (category) => category.id === result.id
              );
              if (index !== -1) {
                this.groups = [
                  ...this.groups.slice(0, index),
                  { ...data },
                  ...this.groups.slice(index + 1),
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

  deleteDialog(item: Group): void {
    const dialogData: ConfirmationDialogData = {
      title: 'Delete Group',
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
        this.groupService.delete(item.id!).subscribe({
          next: () => {
            this.groups = this.groups.filter(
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

  createFormControls(item?: Group) {
    const controls: Record<string, any> = {};

    this.groupFields.forEach((field: Field) => {
      const fieldName = field.name as keyof Group;
      controls[fieldName] = [
        item ? item[fieldName] : '',
        field['validators'] || [], // Access 'validators' through an index signature
      ];
    });

    return controls;
  }
}
