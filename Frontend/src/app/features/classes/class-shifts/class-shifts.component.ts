import { Component, OnInit } from '@angular/core';
import { ClassShiftDto, ClassShiftMapper } from '../models/class-shift.model';
import { ShiftService } from '../../../core/services/shift-service';
import { AlertService } from '../../../shared/alert/alert.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { ClassService } from '../../../core/services/class-service';
import { ClassShiftDialogComponent } from './class-shift-dialogs/class-shift-dialog.component';

@Component({
    selector: 'app-class-shifts',
    templateUrl: './class-shifts.component.html',
    styleUrl: './class-shifts.component.scss',
    standalone: false
})
export class ClassShiftsComponent implements OnInit {
  classes: any[] = [];
  shifts: any[] = [];

  form: FormGroup;
  selectedClassId: number = 0; // Currently selected class ID
  selectedShiftIds: number[] = []; // Currently selected shift IDs for the selected class

  classShifts: ClassShiftDto[] = []; // Original data fetched from the API
  filteredData: ClassShiftDto[] = []; // Data after filtering and sorting
  paginatedData: ClassShiftDto[] = []; // Data displayed on the current page
  searchTerm: string = ''; // Search input value
  sortBy: string = 'className'; // Default sort column
  sortDirection: 'asc' | 'desc' = 'asc'; // Default sort direction
  page: number = 1; // Current page
  pageSize: number = 4; // Default page size

  page_title: string = 'Assign shifts to class';

  constructor(
    private shiftService: ShiftService,
    private classService: ClassService,
    private alertService: AlertService,
    private fb: FormBuilder,
    private dialog: MatDialog
  ) {
    this.form = this.fb.group({
      classId: [''],
      shiftId: [[]], // Initialize with an empty array for multi-select
    });
   
  }

  ngOnInit(): void {
    this.getAllClassesWithShifts();
    this.getClasses();
    this.getShifts();
  }

  getClasses() {
    this.classService.getAll().subscribe({
      next: (data: any[]) => {
        this.classes = data;
      },
      error: (error) => {
        this.alertService.showAlert('danger', error.error.errors?.[0]);
      },
    });
  }

  getShifts() {
    this.shiftService.getAll().subscribe({
      next: (data: any[]) => {
        this.shifts = data;
      },
      error: (error) => {
        this.alertService.showAlert('danger', error.error.errors?.[0]);
      },
    });
  }

  /**
   * Fetch the class shifts from the API or service.
   */
  getAllClassesWithShifts(): void {
    this.shiftService.getAllClassesWithShifts().subscribe({
      next: (data: any[]) => {
        this.classShifts = data;
        this.updateTable();
      },
      error: (error) => {
        this.alertService.showAlert('danger', error.error.errors?.[0]);
      },
    });
  }

  updateTable(): void {
    // Filter by search term
    this.filteredData = this.classShifts.filter((classShift) => {
      const matchesClassName = classShift?.name
        ?.toLowerCase()
        .includes(this.searchTerm?.toLowerCase() || '');
      const matchesShiftName = classShift?.shifts?.some((shift) =>
        shift?.name?.toLowerCase().includes(this.searchTerm?.toLowerCase() || '')
      );
      return matchesClassName || matchesShiftName;
    });
  
    // Sort the filtered data
    this.filteredData.sort((a, b) => {
      const valueA = this.sortBy === 'className' ? a.name || '' : '';
      const valueB = this.sortBy === 'className' ? b.name || '' : '';
  
      const comparison =
        valueA.toLowerCase() < valueB.toLowerCase()
          ? -1
          : valueA.toLowerCase() > valueB.toLowerCase()
          ? 1
          : 0;
  
      return this.sortDirection === 'asc' ? comparison : -comparison;
    });
  
    // Paginate the sorted data
    const start = (this.page - 1) * this.pageSize;
    const end = start + this.pageSize;
    this.paginatedData = this.filteredData.slice(start, end);
  }
  

  sortColumn(column: string): void {
    if (this.sortBy === column) {
      // Toggle sort direction if the same column is clicked
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      // Sort by a new column
      this.sortBy = column;
      this.sortDirection = 'asc';
    }
    this.updateTable();
  }

  /**
   * Handle pagination changes.
   * @param page Page number.
   */
  onPageChange(page: number): void {
    this.page = page;
    this.updateTable();
  }

  addNewItem(): void {
    let classShiftMapper: any = {
      assignedClassesWithShifts: this.classShifts,
      classes: this.classes,
      shifts: this.shifts,
    };
    this.openDialog(classShiftMapper);
  }

  openDialog(item: ClassShiftMapper) {
    const dialogRef = this.dialog.open(ClassShiftDialogComponent, {
      width: '600px',
      height: '500px',
      disableClose: true,
      data: item,
    });

    dialogRef.afterClosed().subscribe((result: any) => {
      if (result) {
        this.shiftService.assignShiftsToClass(result).subscribe({
          next: (data: any) => {
            this.getAllClassesWithShifts();
            this.alertService.showAlert(
              'success',
              `Shifts are assigned succesfully`
            );
          },
          error: (error) => {
            this.alertService.showAlert('danger', error.error.errors?.[0]);
          },
        });
      }
    });
  }
}
