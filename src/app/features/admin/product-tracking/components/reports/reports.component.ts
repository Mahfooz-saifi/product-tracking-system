import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CommonReusableTableComponent } from '../../../../../shared/components/common/common-reusable-table/common-reusable-table.component';
import { ProductTrackingService } from '../../services/product-tracking.service';

@Component({
  selector: 'app-pt-reports',
  standalone: true,
  imports: [CommonModule, FormsModule, CommonReusableTableComponent],
  templateUrl: './reports.component.html',
})
export class PtReportsComponent {
  service = inject(ProductTrackingService);
  reports = ['products', 'barcodes', 'dispatch', 'receipt', 'transport', 'invoices'];
  report = 'products';
  rows: any[] = [];
  columns: any[] = [];

  load(name: string): void {
    this.service.getList(name).subscribe(res => {
      this.rows = res;
      this.columns = Object.keys(res[0] ?? {}).map(key => ({ key, title: key.toUpperCase() }));
    });
  }

  download(): void {
    const lines = [this.columns.map(c => c.key), ...this.rows.map(r => this.columns.map(c => r[c.key]))];
    const csv = lines.map(l => l.map(v => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',')).join('\n');
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    link.download = `${this.report}.csv`;
    link.click();
    URL.revokeObjectURL(link.href);
  }

  ngOnInit(): void {
    this.load(this.report);
  }
}
