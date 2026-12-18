import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CommonReusableTableComponent } from '../../../../../shared/components/common/common-reusable-table/common-reusable-table.component';
import { ProductTrackingService } from '../../services/product-tracking.service';

@Component({
  selector: 'app-pt-invoices',
  standalone: true,
  imports: [CommonModule, FormsModule, CommonReusableTableComponent],
  templateUrl: './invoices.component.html',
})
export class PtInvoicesComponent {
  private service = inject(ProductTrackingService);
  columns = [
    { key: 'no', title: 'Invoice No', sortable: true },
    { key: 'client', title: 'Client', sortable: true },
    { key: 'total', title: 'Total', sortable: true },
    { key: 'paid', title: 'Paid', sortable: true },
    { key: 'balance', title: 'Balance', sortable: true },
    { key: 'status', title: 'Status', sortable: true }
  ];
  rows: any[] = [];

  form: any = {};

  save(): void {
    if (!this.form[this.columns[0].key]) return;
    this.service.add('invoices', { ...this.form });
    this.form = {};
    this.ngOnInit();
  }

  // pehla pending record confirm hota hai
  confirm(): void {
    const row = this.rows.find(r => r.status === 'Partial');
    if (!row) return;
    row.status = 'Paid'; row.paid = row.total; row.balance = 0;
    this.service.notify(`Record Full Payment: ${row[this.columns[0].key]}`);
    this.ngOnInit();
  }

  ngOnInit(): void {
    this.service.getList('invoices').subscribe(res => (this.rows = res));
  }
}
