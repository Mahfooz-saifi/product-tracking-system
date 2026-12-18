import { inject } from '@angular/core';
import { TableStateService } from '../services/reusable-tableProperty-TableState.service';

type AbstractConstructor<T = {}> =
  abstract new (...args: any[]) => T;

export function TableMixin<TBase extends AbstractConstructor>(
  Base: TBase
) {

  abstract class TableClass extends Base {

    protected table =
      inject(TableStateService);

    selectedRows: any[] = [];

    // get currentPage() {
    //   return this.table.currentPage;
    // }

    // set currentPage(value: number) {
    //   this.table.currentPage = value;
    // }


  get currentPage() {
  return this.table.currentPage();
}

set currentPage(value: number) {
  this.table.currentPage.set(value);
}

get pageSize() {
  return this.table.pageSize();
}

set pageSize(value: number) {
  this.table.pageSize.set(value);
}

get searchText() {
  return this.table.searchText();
}

get sortColumn() {
  return this.table.sortColumn();
}

get sortDirection() {
  return this.table.sortDirection();
}

    protected loadDataTable?(): void;

    protected rowSelectionChanged?(
      rows: any[]
    ): void;

   onPageChange(event: any): void {

  this.table.currentPage.set(event.page);

  this.table.pageSize.set(event.pageSize);

  this.loadDataTable?.();
}

 onSearchChange(searchText: string): void {

  this.table.searchText.set(searchText);

  this.table.currentPage.set(1);

  this.loadDataTable?.();
}
   onPageSizeChanged(pageSize: number): void {

  this.table.pageSize.set(pageSize);

  this.table.currentPage.set(1);

  this.loadDataTable?.();
}
   onSortChange(event: any): void {

  this.table.sortColumn.set(event.column);

  this.table.sortDirection.set(event.direction);

  this.loadDataTable?.();
}

   onRowSelectionChange(
  rows: any[]
): void {

  this.table.selectedRows.set(
    rows
  );

  this.rowSelectionChanged?.(
    rows
  );
}


//reset table for all reusable compnents
resetTableState(): void {

  this.table.currentPage.set(1);
  this.table.pageSize.set(10);
  this.table.searchText.set('');
  this.table.sortColumn.set('');
  this.table.sortDirection.set('asc');
  this.table.selectedRows.set([]);

}
  }
  

  return TableClass;
  
}