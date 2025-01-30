import { Component, OnInit } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ClassGroupDto, ClassGroupMapper } from '../models/class-group.model';
import { GroupService } from '../../../core/services/group-service';
import { AlertService } from '../../../shared/alert/alert.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { ClassService } from '../../../core/services/class-service';
import { ClassGroupDialogComponent } from './class-group-dialog.component';

@Component({
    selector: 'app-class-groups',
    templateUrl: './class-groups.component.html',
    styleUrls: ['./class-groups.component.scss'],
    standalone: false
})
export class ClassGroupsComponent implements OnInit {
  classes: any[] = [];
  groups: any[] = [];

  form: FormGroup;
  selectedClassId: number = 0; // Currently selected class ID
  selectedGroupIds: number[] = []; // Currently selected group IDs for the selected class

  classGroups: ClassGroupDto[] = []; // Original data fetched from the API
  filteredData: ClassGroupDto[] = []; // Data after filtering and sorting
  paginatedData: ClassGroupDto[] = []; // Data displayed on the current page
  searchTerm: string = ''; // Search input value
  sortBy: string = 'className'; // Default sort column
  sortDirection: 'asc' | 'desc' = 'asc'; // Default sort direction
  page: number = 1; // Current page
  pageSize: number = 4; // Default page size

  page_title: string = 'Assign groups to class';

  constructor(
    private groupService: GroupService,
    private classService: ClassService,
    private alertService: AlertService,
    private fb: FormBuilder,
    private dialog: MatDialog
  ) {
    this.form = this.fb.group({
      classId: [''],
      groupId: [[]], // Initialize with an empty array for multi-select
    });
   
  }

  ngOnInit(): void {
    this.getAllClassesWithGroups();
    this.getClasses();
    this.getGroups();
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

  getGroups() {
    this.groupService.getAll().subscribe({
      next: (data: any[]) => {
        this.groups = data;
      },
      error: (error) => {
        this.alertService.showAlert('danger', error.error.errors?.[0]);
      },
    });
  }

  /**
   * Fetch the class groups from the API or service.
   */
  getAllClassesWithGroups(): void {
    this.groupService.getAllClassesWithGroups().subscribe({
      next: (data: any[]) => {
        this.classGroups = data;
        this.updateTable();
      },
      error: (error) => {
        console.log(error);
        this.alertService.showAlert('danger', error.error.errors?.[0]);
      },
    });
  }

  /**
   * Filter, sort, and paginate the table data.
   */
  updateTable(): void {
    // Ensure searchTerm is not undefined
    const searchTerm = this.searchTerm?.toLowerCase() || '';
  
    // Filter by search term
    this.filteredData = this.classGroups.filter((classGroup) => {
      const className = classGroup?.name || ''; // Ensure it's a string
      const matchesClassName = className.toLowerCase().includes(searchTerm);
  
      const matchesGroupName = classGroup.groups?.some((group) => {
        const groupName = group?.name || ''; // Ensure it's a string
        return groupName.toLowerCase().includes(searchTerm);
      });
  
      return matchesClassName || matchesGroupName;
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
    let classGroupMapper: any = {
      assignedClassesWithGroups: this.classGroups,
      classes: this.classes,
      groups: this.groups,
    };
    this.openDialog(classGroupMapper);
  }

  openDialog(item: ClassGroupMapper) {
    const dialogRef = this.dialog.open(ClassGroupDialogComponent, {
      width: '600px',
      height: '500px',
      disableClose: true,
      data: item,
    });

    dialogRef.afterClosed().subscribe((result: any) => {
      if (result) {
        this.groupService.assignGroupsToClass(result).subscribe({
          next: (data: any) => {
            this.getAllClassesWithGroups();
            this.alertService.showAlert(
              'success',
              `Groups are assigned succesfully`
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
