import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { FormsModule } from '@angular/forms';
import { CommonReusableTableComponent } from '../../../../../shared/components/common/common-reusable-table/common-reusable-table.component';
import { ProductTrackingService } from '../../services/product-tracking.service';

@Component({
  selector: 'app-pt-scan',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './scan.component.html',
})
export class PtScanComponent {
  private service = inject(ProductTrackingService);
  roles = ['Manufacturer', 'Distributor', 'Transporter', 'Wholesaler', 'Retailer', 'Client'];
  role = 'Manufacturer';
  token = '10000003';
  result: any = null;
  searched = false;

  private camera?: Html5QrcodeScanner;

  startCamera(): void {
    if (this.camera) return;
    this.camera = new Html5QrcodeScanner('pt-reader', { fps: 10, qrbox: { width: 300, height: 120 } }, false);
    this.camera.render(text => {
      this.token = text;
      this.scan();
      this.ngOnDestroy();
    }, () => {});
  }

  ngOnDestroy(): void {
    this.camera?.clear();
    this.camera = undefined;
  }

  scan(): void {
    this.service.getList('barcodes').subscribe(res => {
      this.result = res.find(x => x.token === this.token.trim()) ?? null;
      this.searched = true;
    });
  }
}
