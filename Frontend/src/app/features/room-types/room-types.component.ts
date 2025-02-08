import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlertService } from '../../shared/alert/alert.service';
import { MatDialog } from '@angular/material/dialog';
import { DialogFormComponent } from '../../shared/components/dialog-form/dialog-form.component';
import { ConfirmationDialogData } from '../../shared/services/utility.service';
import { ConfirmationDialogComponent } from '../../shared/components/confirmation-dialog/confirmation-dialog.component';
import { RoomType } from './models/room-types.model';
import { RoomTypeService } from '../../core/services/room-type-service';



@Component({
  selector: 'app-room-types',
  standalone: false,
  
  templateUrl: './room-types.component.html',
  styleUrl: './room-types.component.scss'
})
export class RoomTypesComponent implements OnInit {
  title='RoomType List';
  entityName='RoomType';
  roomTypeForm: FormGroup;
  roomTypes: RoomType[] = [];
  roomTypeFields: any[] = [];
  columns = [
    { field: 'name', header: 'Name', width: '30%' },
    { field: 'description', header: 'Description', width: 'auto' },
    // { field: 'active', header: 'Active', type: "checkbox", width: 'auto' },
  ];

  constructor(
    private roomTypeService: RoomTypeService,
    private alertService: AlertService,
    private fb: FormBuilder,
    private dialog: MatDialog,
    private cdr: ChangeDetectorRef // Add ChangeDetectorRef here
  ) {
    this.roomTypeForm = this.fb.group({});
    this.generateFormFields();    
  }

  generateFormFields(){
    this.roomTypeFields = [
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
    this.roomTypeService.getAll().subscribe({
      next: (data: RoomType[]) => {
        this.roomTypes = data;
      },
      error: (error) => {
        this.alertService.showAlert('danger', error.error.errors?.[0]);
      },
    });
  }

  addNewItem() {
    let roomType: RoomType = {
      name: '',
      description: '',
      // active: true
    };
    this.openDialog(roomType);
  }

  editItem(roomType: RoomType) {
    this.openDialog(roomType);
  }

  deleteItem(roomType: RoomType) {
    this.deleteDialog(roomType);
  }

  openDialog(item?: RoomType) {
    const dialogRef = this.dialog.open(DialogFormComponent, {
      // width: '600px',
      // height: '500px',
      disableClose: true,
      data: {
        entityName: 'RoomType',
        form: this.fb.group(this.createFormControls(item)),
        fields: this.roomTypeFields,
      },
    });

    dialogRef.afterClosed().subscribe((result: RoomType) => {
      if (result) {
        result.name = result.name?.trim();

        if (!result.id) {
          this.roomTypeService.add(result).subscribe({
            next: (data: RoomType) => {
              this.roomTypes = [data, ...this.roomTypes];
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
          this.roomTypeService.update(result.id, result).subscribe({
            next: (data: RoomType) => {
              const index = this.roomTypes.findIndex(
                (category) => category.id === result.id
              );
              if (index !== -1) {
                this.roomTypes = [
                  ...this.roomTypes.slice(0, index),
                  { ...data },
                  ...this.roomTypes.slice(index + 1),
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

  deleteDialog(item: RoomType): void {
    const dialogData: ConfirmationDialogData = {
      title: 'Delete RoomType',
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
        this.roomTypeService.delete(item.id!).subscribe({
          next: () => {
            this.roomTypes = this.roomTypes.filter(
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

  createFormControls(item?: RoomType) {
    const controls: Record<string, any> = {};

    this.roomTypeFields.forEach((field: any) => {
      const fieldName = field.name as keyof RoomType;
      controls[fieldName] = [
        item ? item[fieldName] : '',
        field['validators'] || [], // Access 'validators' through an index signature
      ];
    });

    return controls;
  }
}
