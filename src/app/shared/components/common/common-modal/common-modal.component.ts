import { CommonModule } from '@angular/common';
import {
  Component,
  EventEmitter,
  Input,
  Output
} from '@angular/core';

@Component({
  selector: 'app-common-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './common-modal.component.html',
  styleUrl: './common-modal.component.css'
})
export class CommonModalComponent {

  @Input() isOpen = false;

  @Input() title = 'Modal';

  @Input() subtitle = '';

  @Input()
  size:
    | 'sm'
    | 'md'
    | 'lg'
    | 'xl'
    | '2xl'
    | 'full' = 'lg';

  @Input() showCloseButton = true;

  @Input() closeOnBackdrop = true;

  @Input() showFooter = false;

  @Input() confirmText = 'Save';

  @Input() cancelText = 'Cancel';

  @Input() confirmLoading = false;

  @Input() confirmDisabled = false;

  @Output() closed = new EventEmitter<void>();

  @Output() confirmed = new EventEmitter<void>();


  // ==============================
  // CLOSE
  // ==============================

  close(): void {

    if (this.confirmLoading) {
      return;
    }

    this.closed.emit();
  }


  // ==============================
  // BACKDROP
  // ==============================

  onBackdropClick(): void {

    if (this.closeOnBackdrop) {
      this.close();
    }
  }


  // ==============================
  // CONFIRM
  // ==============================

  confirm(): void {

    if (
      this.confirmDisabled ||
      this.confirmLoading
    ) {
      return;
    }

    this.confirmed.emit();
  }


  // ==============================
  // SIZE
  // ==============================

  get modalWidth(): string {

    switch (this.size) {

      case 'sm':
        return 'max-w-md';

      case 'md':
        return 'max-w-lg';

      case 'lg':
        return 'max-w-2xl';

      case 'xl':
        return 'max-w-4xl';

      case '2xl':
        return 'max-w-6xl';

      case 'full':
        return 'max-w-[95vw]';

      default:
        return 'max-w-2xl';
    }
  }
}