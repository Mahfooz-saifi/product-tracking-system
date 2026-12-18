import {
  Component,
  EventEmitter,
  Input,
  Output,
  OnChanges,
  SimpleChanges,
  inject,
  signal
} from '@angular/core';


import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableColumn } from './reusable-table-columnTable';
import { Router } from '@angular/router';
import { AiComplaintsCardComponent } from '../cards/ai-complaints-card/ai-complaints-card.component';
import { AiComplaintsModalComponent } from '../modals/ai-complaints-modal/ai-complaints-modal.component';
import { CommonModalComponent } from '../common-modal/common-modal.component';


@Component({
  selector: 'app-common-reusable-table',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    AiComplaintsCardComponent,
    AiComplaintsModalComponent,
  ],
  templateUrl: './common-reusable-table.component.html',
  styleUrls: ['./common-reusable-table.component.css']
})
export class CommonReusableTableComponent implements OnChanges {


  protected router = inject(Router);



  // Selected rows
  selectedRows: any[] = [];

    // ==========================================
// INPUT PROPERTIES
// ==========================================

  @Input() showCheckbox = false;
  @Input() showDownload = false;






  @Input() showSearch = true;
  @Input() columns: any[] = [];
  // @Input() columns: TableColumn[] = [];
  @Input() data: any[] = [];
  @Input() loading = false;
  @Input() serverMode = false;
  @Input() totalRecords = 0;
  @Input() currentPage = 1;
  @Input() pageSize = 10;

  @Input() pageSizeOptions: number[] = [
    10, 50, 100,  500, 1000, 2000
  ];


 








@Input() showPageSize = true;

@Input() showPagination = true;

@Input() showInfo = true;
@Input() pageSizeOption = true;

@Input() isNumberOfRecord = true;





 // OUTPUT EVENTS
  // for excel 
  @Input() showExportExcel = false;


  // view details click form modal
 @Output()
viewDetailsClick = new EventEmitter<{
  row: any;
  column: TableColumn;
}>();



  @Output()
  exportExcel = new EventEmitter<void>();


  @Output() pageChange = new EventEmitter<any>();
  @Output() searchChange = new EventEmitter<string>();
  @Output() sortChange = new EventEmitter<any>();
  @Output() pageSizeChange = new EventEmitter<number>();

  // 🔥 FIXED: MISSING OUTPUTS ADDED
  @Output() rowSelectionChange = new EventEmitter<any[]>();
  @Output() rowSelectionClear = new EventEmitter<any[]>();


  @Output() downloadClick = new EventEmitter<any>();


  //view Details Button In the Table 
  @Output()
  actionClick = new EventEmitter<{
    action: string;
    row: any;
  }>();


  // for delete decorator

  // @Output() delete = new EventEmitter<any>();
  //   selectAllCheckbox: any;

  // onDelete(row: any): void {
  //   this.delete.emit(row);
  // }


  // @Output() deleteSelectedRows = new EventEmitter<any[]>();

  // deleteSelected(): void {

  //   if (this.selectedRows.length === 0) {
  //     return;
  //   }

  //   this.deleteSelectedRows.emit([...this.selectedRows]);

  // }




  clearSelection(): void {

    this.selectedRows = [];

    this.rowSelectionChange.emit([]);

  }


  // LOCAL VARIABLES


  searchText = '';
  sortColumn = '';
  sortDirection: 'asc' | 'desc' = 'asc';

  filteredData: any[] = [];
  paginatedData: any[] = [];


  // LIFE CYCLE


  ngOnChanges(changes: SimpleChanges): void {

    if (!this.serverMode) {
      this.filteredData = [...this.data];
      this.updatePagination();
    }
  }


  // SEARCH


  applyFilter(): void {

    if (this.serverMode) {
      this.searchChange.emit(this.searchText);
      return;
    }

    const search = this.searchText.toLowerCase();

    this.filteredData = this.data.filter(row =>
      Object.values(row).some(value =>
        String(value).toLowerCase().includes(search)
      )
    );

    this.currentPage = 1;
    this.updatePagination();
  }


  // SORT


  sort(column: string): void {

    if (this.serverMode) {

      this.sortChange.emit({
        column,
        direction:
          this.sortColumn === column &&
            this.sortDirection === 'asc'
            ? 'desc'
            : 'asc'
      });

      return;
    }

    if (this.sortColumn === column) {
      this.sortDirection =
        this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortColumn = column;
      this.sortDirection = 'asc';
    }

    this.filteredData.sort((a, b) => {

      const v1 = a[column];
      const v2 = b[column];

      if (typeof v1 === 'string') {
        return this.sortDirection === 'asc'
          ? v1.localeCompare(v2)
          : v2.localeCompare(v1);
      }

      return this.sortDirection === 'asc'
        ? v1 - v2
        : v2 - v1;
    });

    this.updatePagination();
  }


  // PAGE SIZE


  onPageSizeChanged(): void {
    this.currentPage = 1;
    this.pageSizeChange.emit(this.pageSize);

    if (!this.serverMode) {
      this.updatePagination();
    }
  }


  // PAGINATION


  updatePagination(): void {

    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;

    this.paginatedData =
      this.filteredData.slice(start, end);
  }

  changePage(page: number): void {

    if (this.serverMode) {
      this.pageChange.emit({
        page,
        pageSize: this.pageSize
      });
      return;
    }

    this.currentPage = page;
    this.updatePagination();
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.changePage(this.currentPage + 1);
    }
  }

  prevPage(): void {
    if (this.currentPage > 1) {
      this.changePage(this.currentPage - 1);
    }
  }


  // GETTERS


  get totalPages(): number {

    return this.serverMode
      ? Math.ceil(this.totalRecords / this.pageSize)
      : Math.ceil(this.filteredData.length / this.pageSize);
  }

  get visiblePages(): number[] {

    const pages: number[] = [];

    let start = Math.max(this.currentPage - 2, 1);
    let end = Math.min(start + 4, this.totalPages);

    if (end - start < 4) {
      start = Math.max(end - 4, 1);
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    return pages;
  }

  get startRecord(): number {

    const total = this.serverMode
      ? this.totalRecords
      : this.filteredData.length;

    if (total === 0) return 0;

    return (this.currentPage - 1) * this.pageSize + 1;
  }

  get endRecord(): number {

    const end = this.currentPage * this.pageSize;

    const total = this.serverMode
      ? this.totalRecords
      : this.filteredData.length;

    return end > total ? total : end;
  }


  // CHECKBOX


  toggleRowSelection(row: any, event: Event): void {

    if (this.isCheckboxDisabled(row)) {
      return;
    }

    const checked = (event.target as HTMLInputElement).checked;

    if (checked) {

      this.selectedRows.push(row);

    } else {

      this.selectedRows =
        this.selectedRows.filter(x => x !== row);

    }

    this.rowSelectionChange.emit(this.selectedRows);

  }

  clearSelectedRows(): void {

    this.selectedRows = [];

    this.rowSelectionClear.emit(this.selectedRows);
  }

  toggleAllRows(event: Event): void {

    const checked = (event.target as HTMLInputElement).checked;

    const rows = this.serverMode ? this.data : this.paginatedData;

    this.selectedRows = checked
      ? rows.filter(r => !this.isCheckboxDisabled(r))
      : [];

    this.rowSelectionChange.emit(this.selectedRows);
  }




  isSelected(row: any): boolean {
    return this.selectedRows.includes(row);
  }


  // 👇 YAHAN ADD KARO
  // isCheckboxDisabled(row: any): boolean {

  //   return (
  //     row.isPatalUploadedDoc == 1 ||
  //     !!row.patalResolutionDocumentPath
  //   );

  // }


  isCheckboxDisabled(row: any): boolean {

  const checkboxColumn = this.columns.find(
    col => col.type === 'checkbox'
  );

  if (!checkboxColumn) {
    return false;
  }

  return checkboxColumn.checkbox?.disabledFn
    ? checkboxColumn.checkbox.disabledFn(row)
    : false;
}

  // DOWNLOAD


  onDownload(row: any): void {
    this.downloadClick.emit(row);
  }


  // get params routeds dynamic

  // navigateToDetails(
  //   row: any,
  //   col: TableColumn
  // ): void {

  //   const payload = {
  //     ApplicationId:
  //       row[
  //       col.viewDetails?.rowKey ??
  //       'applicationId'
  //       ]
  //   };

  //   const encodedData =
  //     encodeURIComponent(
  //       btoa(
  //         JSON.stringify(payload)
  //       )
  //     );

  //   this.router.navigate(
  //     [
  //       col.viewDetails?.route
  //     ],
  //     {
  //       queryParams: {
  //         [
  //           col.viewDetails?.queryKey ??
  //           'data'
  //         ]: encodedData
  //       }
  //     }
  //   );
  // }


navigateToDetails(
  row: any,
  col: TableColumn
): void {

  // ==========================================
  // MODAL MODE
  // ==========================================

  if (col.viewDetails?.modal) {

    this.viewDetailsClick.emit({
      row: row,
      column: col
    });

    return;
  }


  // ==========================================
  // ROUTE MODE
  // ==========================================

  const rowKey =
    col.viewDetails?.rowKey ??
    'applicationId';

  const payload = {
    ApplicationId: row[rowKey]
  };

  const encodedData =
    encodeURIComponent(
      btoa(
        JSON.stringify(payload)
      )
    );

  this.router.navigate(
    [
      col.viewDetails?.route
    ],
    {
      queryParams: {
        [
          col.viewDetails?.queryKey ??
          'data'
        ]: encodedData
      }
    }
  );
}


 


  // modal code

  selectedRow: any = null;

  showModal = false;

  openAnalysisModal(
    row: any

  ): void {

    console.log('Row:', row);

    // console.log('Complaint Id:', complaintId);

    this.selectedRow = row;

    this.showModal = true;
  }

  closeAnalysisModal(): void {

    this.showModal = false;

    this.selectedRow = null;
  }



  // all seleted row
  areAllRowsSelected(): boolean {

  const rows = this.serverMode
    ? this.data
    : this.paginatedData;

  // Get only rows which can be selected
  const selectableRows = rows.filter(
    row => !this.isCheckboxDisabled(row)
  );

  // No selectable rows
  if (selectableRows.length === 0) {
    return false;
  }

  // All selectable rows are selected
  return selectableRows.every(row =>
    this.selectedRows.includes(row)
  );
}


isSomeRowsSelected(): boolean {

  const rows = this.serverMode
    ? this.data
    : this.paginatedData;

  // Get only rows which can be selected
  const selectableRows = rows.filter(
    row => !this.isCheckboxDisabled(row)
  );

  const selectedCount = selectableRows.filter(row =>
    this.selectedRows.includes(row)
  ).length;

  return (
    selectedCount > 0 &&
    selectedCount < selectableRows.length
  );
}



getRowClassFromColumns(row: any): string {

  const columnWithRowClass = this.columns.find(
    col => col.rowClassFn
  );

  return columnWithRowClass?.rowClassFn?.(row) || '';
}


}