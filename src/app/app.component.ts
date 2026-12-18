import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { LoaderComponent } from './shared/components/common/loader/loader.component';
import { LoaderService } from './shared/components/common/loader.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterModule, LoaderComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'GeoFencing Live Tracking System';
  loader = inject(LoaderService);
}
