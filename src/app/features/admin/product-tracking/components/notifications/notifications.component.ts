import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductTrackingService } from '../../services/product-tracking.service';

@Component({
  selector: 'app-pt-notifications',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './notifications.component.html',
})
export class PtNotificationsComponent {
  service = inject(ProductTrackingService);

}
