import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CommonReusableTableComponent } from '../../../../../shared/components/common/common-reusable-table/common-reusable-table.component';
import { ProductTrackingService } from '../../services/product-tracking.service';

@Component({
  selector: 'app-pt-dispatch',
  standalone: true,
  imports: [CommonModule, FormsModule, CommonReusableTableComponent],
  templateUrl: './dispatch.component.html',
})
export class PtDispatchComponent {
  private service = inject(ProductTrackingService);
  columns = [
    { key: 'no', title: 'Dispatch No', sortable: true },
    { key: 'from', title: 'From', sortable: true },
    { key: 'to', title: 'To', sortable: true },
    { key: 'vehicle', title: 'Vehicle', sortable: true },
    { key: 'date', title: 'Expected', sortable: true },
    { key: 'status', title: 'Status', sortable: true }
  ];
  rows: any[] = [];

  form: any = {};

  save(): void {
    if (!this.form[this.columns[0].key]) return;
    this.service.add('dispatch', { ...this.form });
    this.form = {};
    this.ngOnInit();
  }

  // pehla pending record confirm hota hai
  confirm(): void {
    const row = this.rows.find(r => r.status === 'Draft');
    if (!row) return;
    row.status = 'Dispatched';
    this.service.notify(`Confirm Dispatch: ${row[this.columns[0].key]}`);
    this.ngOnInit();
  }

  ngOnInit(): void {
    this.service.getList('dispatch').subscribe(res => (this.rows = res));
  }
}
