import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CommonReusableTableComponent } from '../../../../../shared/components/common/common-reusable-table/common-reusable-table.component';
import { ProductTrackingService } from '../../services/product-tracking.service';

@Component({
  selector: 'app-pt-portal',
  standalone: true,
  imports: [CommonModule, FormsModule, CommonReusableTableComponent],
  templateUrl: './portal.component.html',
})
export class PtPortalComponent {
  service = inject(ProductTrackingService);
  // Demo view: asli permission backend se aani chahiye
  access: Record<string, string[]> = {
    Manufacturer: ['products', 'barcodes', 'dispatch', 'invoices'],
    Distributor: ['receipt', 'dispatch'],
    Transporter: ['transport'],
    Wholesaler: ['receipt', 'dispatch'],
    Retailer: ['receipt', 'products'],
    Client: ['products', 'invoices'],
  };
  roles = Object.keys(this.access);
  role = 'Client';
  screen = 'products';
  rows: any[] = [];
  columns: any[] = [];

  load(name: string): void {
    this.service.getList(name).subscribe(res => {
      this.rows = res;
      this.columns = Object.keys(res[0] ?? {}).map(key => ({ key, title: key.toUpperCase() }));
    });
  }

  changeRole(): void {
    this.screen = this.access[this.role][0];
    this.load(this.screen);
  }

  ngOnInit(): void {
    this.load(this.screen);
  }
}
