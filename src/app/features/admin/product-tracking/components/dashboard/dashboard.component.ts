import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonReusableTableComponent } from '../../../../../shared/components/common/common-reusable-table/common-reusable-table.component';
import { ProductTrackingService } from '../../services/product-tracking.service';

@Component({
  selector: 'app-pt-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './dashboard.component.html',
})
export class PtDashboardComponent {
  private service = inject(ProductTrackingService);
  cards: any[] = [];

  ngOnInit(): void {
    const list = [
      ['products', 'Products', 'from-blue-600 to-indigo-700', 'fa-solid fa-box'],
      ['barcodes', 'Barcodes', 'from-violet-600 to-purple-700', 'fa-solid fa-barcode'],
      ['dispatch', 'Dispatches', 'from-orange-500 to-red-600', 'fa-solid fa-truck-fast'],
      ['receipt', 'Receipts', 'from-emerald-600 to-teal-700', 'fa-solid fa-clipboard-check'],
      ['transport', 'Transport Jobs', 'from-cyan-600 to-sky-700', 'fa-solid fa-route'],
      ['invoices', 'Invoices', 'from-rose-600 to-pink-700', 'fa-solid fa-file-invoice'],
    ];
    this.cards = list.map(([key, label, color, icon]) => {
      let value = 0;
      this.service.getList(key).subscribe(res => (value = res.length));
      return { key, label, color, icon, value };
    });
  }
}
