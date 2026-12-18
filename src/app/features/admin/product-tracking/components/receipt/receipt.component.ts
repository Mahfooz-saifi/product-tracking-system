import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CommonReusableTableComponent } from '../../../../../shared/components/common/common-reusable-table/common-reusable-table.component';
import { ProductTrackingService } from '../../services/product-tracking.service';

@Component({
  selector: 'app-pt-receipt',
  standalone: true,
  imports: [CommonModule, FormsModule, CommonReusableTableComponent],
  templateUrl: './receipt.component.html',
})
export class PtReceiptComponent {
  private service = inject(ProductTrackingService);
  columns = [
    { key: 'no', title: 'Receipt No', sortable: true },
    { key: 'dispatch', title: 'Dispatch', sortable: true },
    { key: 'org', title: 'Received By', sortable: true },
    { key: 'expected', title: 'Expected', sortable: true },
    { key: 'received', title: 'Received', sortable: true },
    { key: 'damaged', title: 'Damaged', sortable: true },
    { key: 'status', title: 'Status', sortable: true }
  ];
  rows: any[] = [];

  form: any = {};

  save(): void {
    if (!this.form[this.columns[0].key]) return;
    this.service.add('receipt', { ...this.form });
    this.form = {};
    this.ngOnInit();
  }

  // pehla pending record confirm hota hai
  confirm(): void {
    const row = this.rows.find(r => r.status === 'Partial');
    if (!row) return;
    row.status = 'Accepted';
    this.service.notify(`Confirm Receipt: ${row[this.columns[0].key]}`);
    this.ngOnInit();
  }

  ngOnInit(): void {
    this.service.getList('receipt').subscribe(res => (this.rows = res));
  }
}
