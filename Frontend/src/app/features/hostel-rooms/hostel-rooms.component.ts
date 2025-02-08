import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { AlertService } from '../../shared/alert/alert.service';
import { HostelService } from '../../core/services/hostel-service';
import { RoomTypeService } from '../../core/services/room-type-service';
import { DialogFormComponent } from '../../shared/components/dialog-form/dialog-form.component';
import { ConfirmationDialogData } from '../../shared/services/utility.service';
import { ConfirmationDialogComponent } from '../../shared/components/confirmation-dialog/confirmation-dialog.component';
import { HostelRoom } from './models/hostel-rooms.model';
import { HostelRoomService } from '../../core/services/hostel-room-service';

@Component({
  selector: 'app-hostel-rooms',
  standalone: false,
  
  templateUrl: './hostel-rooms.component.html',
  styleUrl: './hostel-rooms.component.scss'
})
export class HostelRoomsComponent implements OnInit {
  title = 'Hostel Room List';
  entityName = 'Hostel Room';
  hostelRoomForm: FormGroup;
  hostelRooms: HostelRoom[] = [];
  hostelRoomFields: any[] = [];
  hostels: any[] = []; // For hostel dropdown
  roomTypes: any[] = []; // For room type dropdown

  columns = [
    { field: 'number', header: 'Room Number', width: '15%' },
    { field: 'hostelName', header: 'Hostel', width: 'auto' },
    { field: 'roomTypeName', header: 'Room Type', width: 'auto' },
    { field: 'numberOfBed', header: 'Beds', width: 'auto' },
    { field: 'costPerBed', header: 'Cost Per Bed', width: 'auto' },
    { field: 'description', header: 'Description', width: 'auto' },
  ];

  constructor(
    private hostelRoomService: HostelRoomService,
    private hostelService: HostelService,
    private roomTypeService: RoomTypeService,
    private alertService: AlertService,
    private fb: FormBuilder,
    private dialog: MatDialog,
    private cdr: ChangeDetectorRef
  ) {
    this.hostelRoomForm = this.fb.group({});
  }

  ngOnInit(): void {
    this.getAll();
    this.getHostels();
    this.getRoomTypes();
  }

  // Fetch all hostel rooms
  getAll() {
    this.hostelRoomService.getAll().subscribe({
      next: (data: HostelRoom[]) => {
        this.hostelRooms = data;
      },
      error: (error: any) => {
        this.alertService.showAlert('danger', error.error.errors?.[0]);
      },
    });
  }

  // Fetch hostels for dropdown
  getHostels() {
    this.hostelService.getAll().subscribe({
      next: (data: any) => {
        this.hostels = data.map((hostel: any) => ({
          id: hostel.id,
          name: hostel.name,
        }));
        this.generateFormFields();
      },
      error: (error: any) => {
        this.alertService.showAlert('danger', error.error.errors?.[0]);
      },
    });
  }

  // Fetch room types for dropdown
  getRoomTypes() {
    this.roomTypeService.getAll().subscribe({
      next: (data: any) => {
        this.roomTypes = data.map((type: any) => ({
          id: type.id,
          name: type.name,
        }));
        this.generateFormFields();
      },
      error: (error: any) => {
        this.alertService.showAlert('danger', error.error.errors?.[0]);
      },
    });
  }

  // Generate form fields dynamically
  generateFormFields() {
    this.hostelRoomFields = [
      { name: 'id', label: 'ID', type: 'hidden' },
      {
        name: 'number',
        label: 'Room Number',
        type: 'number',
        validators: [Validators.required],
        errorMessages: {
          required: 'Room number is required',
        },
      },
      {
        name: 'hostelId',
        label: 'Hostel',
        type: 'select',
        options: this.hostels,
        validators: [Validators.required],
        errorMessages: { required: 'Hostel is required' },
      },
      {
        name: 'roomTypeId',
        label: 'Room Type',
        type: 'select',
        options: this.roomTypes,
        validators: [Validators.required],
        errorMessages: { required: 'Room type is required' },
      },
      {
        name: 'numberOfBed',
        label: 'Number of Beds',
        type: 'number',
        validators: [Validators.required, Validators.min(1)],
        errorMessages: {
          required: 'Number of beds is required',
          min: 'At least 1 bed is required',
        },
      },
      {
        name: 'costPerBed',
        label: 'Cost Per Bed',
        type: 'number',
        validators: [Validators.required, Validators.min(0)],
        errorMessages: {
          required: 'Cost per bed is required',
          min: 'Cost cannot be negative',
        },
      },
      {
        name: 'description',
        label: 'Description',
        type: 'textarea',
        validators: [],
        errorMessages: {},
      },
    ];
  }

  // Open dialog for adding/editing a hostel room
  openDialog(item?: HostelRoom) {
    const dialogRef = this.dialog.open(DialogFormComponent, {
      width: '600px',
      height: '500px',
      disableClose: true,
      data: {
        entityName: this.entityName,
        form: this.fb.group(this.createFormControls(item)),
        fields: this.hostelRoomFields,
      },
    });

    dialogRef.afterClosed().subscribe((result: HostelRoom) => {
      if (result) {
        if (!result.id) {
          this.hostelRoomService.add(result).subscribe({
            next: (data: HostelRoom) => {
              this.getAll();
              this.alertService.showAlert(
                'success',
                `${data.number} added successfully`
              );
            },
            error: (error: any) => {
              this.alertService.showAlert('danger', error.error.errors?.[0]);
            },
          });
        } else {
          this.hostelRoomService.update(result.id, result).subscribe({
            next: (data: HostelRoom) => {
              this.getAll();
              this.alertService.showAlert(
                'success',
                `${data.number} updated successfully`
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

  // Delete a hostel room
  deleteItem(item: HostelRoom) {
    const dialogData: ConfirmationDialogData = {
      title: 'Delete Hostel Room',
      message: `Are you sure you want to delete ${item.number}?`,
      confirmButtonText: 'Delete',
      cancelButtonText: 'Cancel',
    };

    const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
      width: '400px',
      data: dialogData,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.hostelRoomService.delete(item.id!).subscribe({
          next: () => {
            this.hostelRooms = this.hostelRooms.filter(
              (room) => room.id !== item.id
            );
            this.alertService.showAlert(
              'success',
              `${item.number} deleted successfully`
            );
          },
          error: (error: any) => {
            const errorMessage =
              error.error.errors?.[0] || `Failed to delete ${item.number}`;
            this.alertService.showAlert('danger', errorMessage);
          },
        });
      }
    });
  }

  // Create form controls dynamically
  createFormControls(item?: any) {
    const controls: any = {};
    this.hostelRoomFields.forEach((field: any) => {
      controls[field.name] = [
        item ? item[field.name] : '',
        field.validators || [],
      ];
    });
    return controls;
  }

  // Add new hostel room
  addNewItem() {
    const newRoom: HostelRoom = {
      number: '',
      hostelId: 0,
      roomTypeId: 0,
      numberOfBed: 0,
      costPerBed: 0,
      description: '',
    };
    this.openDialog(newRoom);
  }

  // Edit existing hostel room
  editItem(item: HostelRoom) {
    this.openDialog(item);
  }
}