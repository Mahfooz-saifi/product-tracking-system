import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import JsBarcode from 'jsbarcode';
import { FormsModule } from '@angular/forms';
import { CommonReusableTableComponent } from '../../../../../shared/components/common/common-reusable-table/common-reusable-table.component';
import { ProductTrackingService } from '../../services/product-tracking.service';

@Component({
  selector: 'app-pt-barcodes',
  standalone: true,
  imports: [CommonModule, FormsModule, CommonReusableTableComponent],
  templateUrl: './barcodes.component.html',
})
export class PtBarcodesComponent {
  private service = inject(ProductTrackingService);
  columns = [
    { key: 'token', title: 'Token', sortable: true },
    { key: 'product', title: 'Product', sortable: true },
    { key: 'serial', title: 'Serial', sortable: true },
    { key: 'type', title: 'Type', sortable: true },
    { key: 'status', title: 'Status', sortable: true }
  ];
  rows: any[] = [];

  labels: any[] = [];
  form: any = {};

  save(): void {
    if (!this.form[this.columns[0].key]) return;
    this.service.add('barcodes', { ...this.form });
    this.form = {};
    this.ngOnInit();
  }

  ngOnInit(): void {
    this.service.getList('barcodes').subscribe(res => {
      this.rows = res;
      this.labels = res.map(r => {
        const canvas = document.createElement('canvas');
        JsBarcode(canvas, r.token, { format: 'CODE128', width: 3, height: 90, fontSize: 22 });
        return { ...r, img: canvas.toDataURL() };
      });
    });
  }
}
