import { Component, OnInit } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ClassSectionDto, ClassSectionMapper } from '../models/class-section.model';
import { SectionService } from '../../../core/services/section-service';
import { AlertService } from '../../../shared/alert/alert.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { ClassService } from '../../../core/services/class-service';
import { ClassSectionDialogComponent } from './class-section-dialog/class-section-dialog.component';
import { Section } from '../../sections/models/section.model';

@Component({
    selector: 'app-class-sections',
    templateUrl: './class-sections.component.html',
    styleUrl: './class-sections.component.scss',
    standalone: false
})
export class ClassSectionsComponent implements OnInit {
  classes: any[] = [];
  sections: any[] = [];

  form: FormGroup;
  selectedClassId: number = 0; // Currently selected class ID
  selectedSectionIds: number[] = []; // Currently selected section IDs for the selected class

  classSections: ClassSectionDto[] = []; // Original data fetched from the API
  filteredData: ClassSectionDto[] = []; // Data after filtering and sorting
  paginatedData: ClassSectionDto[] = []; // Data displayed on the current page
  searchTerm: string = ''; // Search input value
  sortBy: string = 'className'; // Default sort column
  sortDirection: 'asc' | 'desc' = 'asc'; // Default sort direction
  page: number = 1; // Current page
  pageSize: number = 4; // Default page size

  page_title: string = 'Assign sections to class';

  constructor(
    private sectionService: SectionService,
    private classService: ClassService,
    private alertService: AlertService,
    private fb: FormBuilder,
    private dialog: MatDialog
  ) {
    this.form = this.fb.group({
      classId: [''],
      sectionId: [[]], // Initialize with an empty array for multi-select
    });
   
  }

  ngOnInit(): void {
    this.getAllClassesWithSections();
    this.getClasses();
    this.getSections();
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

  getSections() {
    this.sectionService.getAll().subscribe({
      next: (data: any[]) => {
        this.sections = data;
      },
      error: (error) => {
        this.alertService.showAlert('danger', error.error.errors?.[0]);
      },
    });
  }

  /**
   * Fetch the class sections from the API or service.
   */
  getAllClassesWithSections(): void {
    this.sectionService.getAllClassesWithSections().subscribe({
      next: (data: any[]) => {
        this.classSections = data;
        this.updateTable();
      },
      error: (error) => {
        this.alertService.showAlert('danger', error.error.errors?.[0]);
      },
    });
  }

  /**
   * Filter, sort, and paginate the table data.
   */
  // updateTable(): void {
  //   // Filter by search term
  //   this.filteredData = this.classSections.filter((classSection) => {
  //     const matchesClassName = classSection?.className
  //       .toLowerCase()
  //       .includes(this.searchTerm.toLowerCase());
  //     const matchesSectionName = classSection.sections.some((section) =>
  //       section.name.toLowerCase().includes(this.searchTerm.toLowerCase())
  //     );
  //     return matchesClassName || matchesSectionName;
  //   });

  //   // Sort the filtered data
  //   this.filteredData.sort((a, b) => {
  //     const valueA = this.sortBy === 'className' ? a.className : '';
  //     const valueB = this.sortBy === 'className' ? b.className : '';

  //     const comparison =
  //       valueA.toLowerCase() < valueB.toLowerCase()
  //         ? -1
  //         : valueA.toLowerCase() > valueB.toLowerCase()
  //         ? 1
  //         : 0;

  //     return this.sortDirection === 'asc' ? comparison : -comparison;
  //   });

  //   // Paginate the sorted data
  //   const start = (this.page - 1) * this.pageSize;
  //   const end = start + this.pageSize;
  //   this.paginatedData = this.filteredData.slice(start, end);
  // }

  updateTable(): void {
    // Filter by search term
    this.filteredData = this.classSections.filter((classSection) => {
      const matchesClassName = classSection?.name
        ?.toLowerCase()
        .includes(this.searchTerm?.toLowerCase() || '');
      const matchesSectionName = classSection?.sections?.some((section) =>
        section?.name?.toLowerCase().includes(this.searchTerm?.toLowerCase() || '')
      );
      return matchesClassName || matchesSectionName;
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
    let classSectionMapper: any = {
      assignedClassesWithSections: this.classSections,
      classes: this.classes,
      sections: this.sections,
    };
    this.openDialog(classSectionMapper);
  }

  openDialog(item: ClassSectionMapper) {
    const dialogRef = this.dialog.open(ClassSectionDialogComponent, {
      width: '600px',
      height: '500px',
      disableClose: true,
      data: item,
    });

    dialogRef.afterClosed().subscribe((result: any) => {
      if (result) {
        this.sectionService.assignSectionsToClass(result).subscribe({
          next: (data: any) => {
            this.getAllClassesWithSections();
            this.alertService.showAlert(
              'success',
              `Sections are assigned succesfully`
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
