import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CommonReusableTableComponent } from '../../../../../shared/components/common/common-reusable-table/common-reusable-table.component';
import { ProductTrackingService } from '../../services/product-tracking.service';

@Component({
  selector: 'app-pt-transport',
  standalone: true,
  imports: [CommonModule, FormsModule, CommonReusableTableComponent],
  templateUrl: './transport.component.html',
})
export class PtTransportComponent {
  private service = inject(ProductTrackingService);
  columns = [
    { key: 'shipment', title: 'Shipment', sortable: true },
    { key: 'pickup', title: 'Pickup', sortable: true },
    { key: 'drop', title: 'Drop', sortable: true },
    { key: 'location', title: 'Current Location', sortable: true },
    { key: 'status', title: 'Status', sortable: true }
  ];
  rows: any[] = [];

  form: any = {};

  save(): void {
    if (!this.form[this.columns[0].key]) return;
    this.service.add('transport', { ...this.form });
    this.form = {};
    this.ngOnInit();
  }

  // pehla pending record confirm hota hai
  confirm(): void {
    const row = this.rows.find(r => r.status === 'In Transit');
    if (!row) return;
    row.status = 'Delivered';
    this.service.notify(`Confirm Delivery: ${row[this.columns[0].key]}`);
    this.ngOnInit();
  }

  ngOnInit(): void {
    this.service.getList('transport').subscribe(res => (this.rows = res));
  }
}
