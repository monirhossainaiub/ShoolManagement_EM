// import {
//   Component,
//   Input,
//   OnInit,
//   EventEmitter,
//   Output,
//   SimpleChanges,
// } from '@angular/core';
// import { NgbPaginationConfig } from '@ng-bootstrap/ng-bootstrap';

// export type SortDirection = 'asc' | 'desc' | '';

// interface Column {
//   field: string; // Property name in the entity
//   header: string; // Header name to display
//   width?: string;
// }

// @Component({
//   selector: 'app-table',
//   templateUrl: './table.component.html',
//   providers: [NgbPaginationConfig], // Add pagination config provider
// })
// export class TableComponent<T extends { [key: string]: any }>
//   implements OnInit
// {
//   entityName: string = '';
//   addEntityTitle: string = 'Add ' + this.entityName;

//   @Output() newItemEvent = new EventEmitter<void>();
//   @Output() editItemEvent = new EventEmitter<any>(); // Emits data to the parent
//   @Output() deleteItemEvent = new EventEmitter<any>();

//   @Input() columns: Column[] = []; // Columns of the table
//   @Input() data: T[] = []; // The full dataset
//   paginatedData: T[] = []; // Data to be displayed on the current page
//   filteredData: T[] = []; // Data after filtering

//   searchTerm: string = ''; // Search term for filtering
//   sortBy: string = ''; // Column to sort by
//   sortDirection: SortDirection = ''; // Sort direction (asc or desc)

//   // Pagination settings
//   page: number = 1; // Current page number
//   pageSize: number = 50; // Number of items per page

//   ngOnInit() {
//     this.updateTable();
//   }

//   ngOnChanges(changes: SimpleChanges): void {
//     if (changes['data']) {
//       this.updateTable();
//     }
//   }

//   // Method to sort data by column
//   sortColumn(column: Column) {
//     if (this.sortBy === column.field) {
//       this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
//     } else {
//       this.sortBy = column.field;
//       this.sortDirection = 'asc'; // Default to ascending when a new column is sorted
//     }

//     this.updateTable(); // Update after sorting
//   }

//   // Method to filter, sort, and paginate the data
//   updateTable() {
//     // Step 1: Filter the data based on the search term
//     this.filteredData = this.data.filter((item) => {
//       return Object.keys(item).some((key) =>
//         String(item[key]).toLowerCase().includes(this.searchTerm.toLowerCase())
//       );
//     });

//     // Step 2: Sort the filtered data
//     let sortedData = [...this.filteredData];
//     if (this.sortBy) {
//       sortedData.sort((a, b) => {
//         const aValue = a[this.sortBy];
//         const bValue = b[this.sortBy];

//         if (this.sortDirection === 'asc') {
//           return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
//         } else {
//           return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
//         }
//       });
//     }

//     // Step 3: Paginate the sorted data
//     const startIndex = (this.page - 1) * this.pageSize;
//     const endIndex = startIndex + this.pageSize;
//     this.paginatedData = sortedData.slice(startIndex, endIndex);
//   }

//   // Method for changing the page number
//   onPageChange(pageNum: number) {
//     this.page = pageNum;
//     this.updateTable(); // Update after changing the page
//   }

//   addNewItem() {
//     this.newItemEvent.emit();
//   }

//   editItem(item: T) {
//     this.editItemEvent.emit(item);
//   }

//   deleteItem(item: T) {
//     this.deleteItemEvent.emit(item);
//   }

//   // Utility method to determine if a field represents a time
//   isTimeField(field: string): boolean {
//     return (
//       this.columns.find((col) => col.field === field)?.isTimeField ?? false
//     );
//   }
//   // Utility method to format time or date
//   formatTime(value: any): string {
//     if (!value) return '';

//     const date = new Date(value);
//     if (isNaN(date.getTime())) {
//       return value; // Return original value if not a valid date
//     }
//     // Format time as AM/PM
//     const options: Intl.DateTimeFormatOptions = {
//       hour: 'numeric',
//       minute: 'numeric',
//       hour12: true,
//     };

//     const timeString = date.toLocaleTimeString(undefined, options);

//     // Optionally add the date in DD-MMM-YYYY format
//     const dateString = date.toLocaleDateString(undefined, {
//       day: '2-digit',
//       month: 'short',
//       year: 'numeric',
//     });

//     // Combine date and time if needed
//     return `${dateString} ${timeString}`;
//   }
// }


import {
  Component,
  Input,
  OnInit,
  EventEmitter,
  Output,
  SimpleChanges,
} from '@angular/core';
import { NgbPaginationConfig } from '@ng-bootstrap/ng-bootstrap';

export type SortDirection = 'asc' | 'desc' | '';

interface Column {
  field: string; // Property name in the entity
  header: string; // Header name to display
  width?: string;
  isTimeField?: boolean; // Metadata to indicate if a column is a time field
  type?: string; //'checkbox' | 'text' | 'date' | 'number'; // Define column types
}


@Component({
    selector: 'app-table',
    templateUrl: './table.component.html',
    providers: [NgbPaginationConfig],
    standalone: false
})
export class TableComponent<T extends { [key: string]: any }> implements OnInit {
  @Input() entityName?: string = ''; // Input for entity name
  @Input() tableTitle?: string = ''; // Input for table title

  // addEntityTitle: string = 'Add ' + this.entityName;
  addEntityTitle: string = ''; // Derived property

  @Output() newItemEvent = new EventEmitter<void>();
  @Output() editItemEvent = new EventEmitter<any>(); // Emits data to the parent
  @Output() deleteItemEvent = new EventEmitter<any>();

  @Input() columns: Column[] = []; // Columns of the table
  @Input() data: T[] = []; // The full dataset
  paginatedData: T[] = []; // Data to be displayed on the current page
  filteredData: T[] = []; // Data after filtering

  searchTerm: string = ''; // Search term for filtering
  sortBy: string = ''; // Column to sort by
  sortDirection: SortDirection = ''; // Sort direction (asc or desc)

  // Pagination settings
  page: number = 1; // Current page number
  pageSize: number = 50; // Number of items per page

  ngOnInit() {
    this.updateTable();
    this.updateAddEntityTitle(); // Update on initialization
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['data']) {
      this.updateTable();
    }
    if (changes['entityName']) {
      this.updateAddEntityTitle(); // Update title whenever `entityName` changes
    }
  }

  private updateAddEntityTitle(): void {
    this.addEntityTitle = `Add ${this.entityName || ''}`;
  }

  // Method to sort data by column
  sortColumn(column: Column) {
    if (this.sortBy === column.field) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortBy = column.field;
      this.sortDirection = 'asc'; // Default to ascending when a new column is sorted
    }

    this.updateTable(); // Update after sorting
  }

  // Method to filter, sort, and paginate the data
  updateTable() {
    // Step 1: Filter the data based on the search term
    this.filteredData = this.data.filter((item) => {
      return Object.keys(item).some((key) =>
        String(item[key]).toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    });

    // Step 2: Sort the filtered data
    let sortedData = [...this.filteredData];
    if (this.sortBy) {
      sortedData.sort((a, b) => {
        const aValue = a[this.sortBy];
        const bValue = b[this.sortBy];

        if (this.sortDirection === 'asc') {
          return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
        } else {
          return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
        }
      });
    }

    // Step 3: Paginate the sorted data
    const startIndex = (this.page - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.paginatedData = sortedData.slice(startIndex, endIndex);
  }

  // Method for changing the page number
  onPageChange(pageNum: number) {
    this.page = pageNum;
    this.updateTable(); // Update after changing the page
  }

  addNewItem() {
    this.newItemEvent.emit();
  }

  editItem(item: T) {
    this.editItemEvent.emit(item);
  }

  deleteItem(item: T) {
    this.deleteItemEvent.emit(item);
  }

  // Utility method to determine if a field represents a time
  isTimeField(field: string): boolean {
    return (
      this.columns.find((col) => col.field === field)?.isTimeField ?? false
    );
  }

  // Utility method to format time or date
  formatTime(value: any): string {
    if (!value) return ''; // Return empty for null or undefined values
  
    // If it's a time string in the format 'hh:mm' or 'hh:mm:ss'
    if (/^\d{2}:\d{2}(:\d{2})?$/.test(value)) {
      const [hours, minutes] = value.split(':');
      const date = new Date();
      date.setHours(+hours, +minutes, 0); // Use current date for time formatting
      return this.formatToAMPM(date);
    }
  
    // Handle ISO date strings or timestamps
    const date = new Date(value);
    if (!isNaN(date.getTime())) {
      return this.formatToAMPM(date); // Format and return time part only
    }
  
    return value; // Return as is if it's neither a time nor a valid date
  }
  
  private formatToAMPM(date: Date): string {
    const options: Intl.DateTimeFormatOptions = {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    };
    return date.toLocaleTimeString(undefined, options); // Only return time in AM/PM format
  }
  
  
}
