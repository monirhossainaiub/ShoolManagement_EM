import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
    selector: 'app-table-parent-collapse',
    templateUrl: './table-parent-collapse.component.html',
    styleUrls: ['./table-parent-collapse.component.scss'],
    standalone: false
})
export class TableParentCollapseComponent {
  @Input() columns: { key: string; label: string; sortable: boolean }[] = [];
  @Input() data: any[] = [];
  @Input() pageSizeOptions = [2, 4, 6, 10, 20];
  @Input() pageSize = 4;
  @Input() searchPlaceholder = 'Search...';
  @Input() addButtonTitle = 'Add Item';

  @Output() edit = new EventEmitter<any>();
  @Output() delete = new EventEmitter<any>();
  @Output() add = new EventEmitter<void>();
  @Output() pageChange = new EventEmitter<number>();
  @Output() sortChange = new EventEmitter<{ column: string; direction: string }>();

  searchTerm = '';
  page = 1;

  get filteredData() {
    const searchTerm = this.searchTerm.toLowerCase();
    return this.data.filter((item) =>
      this.columns.some((col) =>
        item[col.key]?.toString().toLowerCase().includes(searchTerm)
      )
    );
  }

  get paginatedData() {
    const start = (this.page - 1) * this.pageSize;
    return this.filteredData.slice(start, start + this.pageSize);
  }

  onSort(column: string) {
    this.sortChange.emit({ column, direction: 'asc' }); // Emit sort event
  }

  onPageChange(newPage: number) {
    this.page = newPage;
    this.pageChange.emit(this.page);
  }

  onEdit(item: any) {
    this.edit.emit(item);
  }

  onDelete(item: any) {
    this.delete.emit(item);
  }

  onAdd() {
    this.add.emit();
  }

  updateTable() {
    // Placeholder for any table updates triggered by UI actions
  }
}
