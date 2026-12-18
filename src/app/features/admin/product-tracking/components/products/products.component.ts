import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CommonReusableTableComponent } from '../../../../../shared/components/common/common-reusable-table/common-reusable-table.component';
import { ProductTrackingService } from '../../services/product-tracking.service';

@Component({
  selector: 'app-pt-products',
  standalone: true,
  imports: [CommonModule, FormsModule, CommonReusableTableComponent],
  templateUrl: './products.component.html',
})
export class PtProductsComponent {
  private service = inject(ProductTrackingService);
  columns = [
    { key: 'code', title: 'Code', sortable: true },
    { key: 'name', title: 'Product', sortable: true },
    { key: 'batch', title: 'Batch', sortable: true },
    { key: 'qty', title: 'Qty', sortable: true },
    { key: 'mode', title: 'Tracking', sortable: true },
    { key: 'status', title: 'Status', sortable: true }
  ];
  rows: any[] = [];

  form: any = {};

  save(): void {
    if (!this.form[this.columns[0].key]) return;
    this.service.add('products', { ...this.form });
    this.form = {};
    this.ngOnInit();
  }

  ngOnInit(): void {
    this.service.getList('products').subscribe(res => (this.rows = res));
  }
}
