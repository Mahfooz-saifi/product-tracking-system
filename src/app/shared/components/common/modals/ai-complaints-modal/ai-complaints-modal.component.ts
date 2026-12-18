import {
  Component,
  Input,
  Output,
  EventEmitter
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { AiComplaintsCardComponent } from '../../cards/ai-complaints-card/ai-complaints-card.component';

@Component({
  selector: 'app-ai-complaints-modal',
  standalone: true,
  imports: [CommonModule,AiComplaintsCardComponent ],
  templateUrl: './ai-complaints-modal.component.html',
  styleUrl: './ai-complaints-modal.component.css'
})
export class AiComplaintsModalComponent {
  @Input() aiResponse!: string;

@Input() departmentActionRequest!: string;





@Output()
closeModal =
  new EventEmitter<void>();

onClose(): void {

  this.closeModal.emit();

}

  

  // @Input()
  // cardType!: string;

  // @Input()
  // value!: string;

  // @Input()
  // complaintId!: number;

  // @Output()
  // closeModal =
  //   new EventEmitter<void>();

  // close(): void {

  //   this.closeModal.emit();
  // }



}