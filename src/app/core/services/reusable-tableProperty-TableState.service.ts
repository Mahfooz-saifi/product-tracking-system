import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TableStateService {

  currentPage = signal(1);

  pageSize = signal(10);

  searchText = signal('');

  sortColumn = signal('');

  sortDirection = signal<'asc' | 'desc'>('asc');

  tableData = signal<any[]>([]);

  loading = signal(false);

  totalRecords = signal(0);

  selectedRows = signal<any[]>([]);
  search: any;

  //reusable table selected row cler on new table intialise 
  clearSelection(): void {
    this.selectedRows.set([]);
  }
}