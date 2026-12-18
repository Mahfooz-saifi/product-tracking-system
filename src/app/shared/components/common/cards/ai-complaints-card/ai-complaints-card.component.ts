import {
  Component,
  EventEmitter,
  Input,
  Output,
  signal
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { AiComplaintsModalComponent } from '../../modals/ai-complaints-modal/ai-complaints-modal.component';

@Component({
  selector: 'app-ai-complaints-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ai-complaints-card.component.html',
  styleUrl: './ai-complaints-card.component.css',
})
export class AiComplaintsCardComponent {







  expandedCards =
    signal<Record<string, boolean>>({});




    @Input()
isModalView = false;



@Output()
viewDetails =
  new EventEmitter<number>();

 @Input() cardType: 'aiResponse' | 'departmentActionRequest' = 'aiResponse';



  @Input() complaintData: string = '';

  @Input() value: string = '';
  

  @Input() complaintId!: number;


onViewDetails(): void {

  this.viewDetails.emit(
    this.complaintId
  );

}
  

isAI(): boolean {
  return this.cardType === 'aiResponse';
}

isDepartment(): boolean {
  return this.cardType === 'departmentActionRequest';
}

  getSeverityScore(aiResponse: string): number {

    const match =
      aiResponse?.match(
        /AI Severity Score\s*:\s*(\d+)/
      );

    return match
      ? +match[1]
      : 0;
  }




  getRiskLevel(
    score: number
  ): string {

    if (score >= 8) {
      return 'Critical';
    }

    if (score >= 6) {
      return 'High';
    }

    if (score >= 4) {
      return 'Moderate';
    }

    return 'Low';
  }

  parseAIResponse(
    data: string
  ): any {

    try {

      return JSON.parse(data);

    } catch {

      return null;
    }
  }

  parseDepartmentRequest(data: string): any {
  try {
    return JSON.parse(data);
  } catch {
    return {};
  }
}
 

  toggleCard(
    key: string
  ): void {

    this.expandedCards.update(
      cards => ({
        ...cards,
        [key]: !cards[key]
      })
    );
  }

  isExpanded(
    key: string
  ): boolean {

    return !!this.expandedCards()[key];
  }

  parseAIResponseText(
    data: string
  ): any {

    if (!data) {
      return null;
    }

    const result: any = {};

    data
      .split('\n')
      .forEach(line => {

        const parts =
          line.split(':');

        if (
          parts.length > 1
        ) {

          const key =
            parts[0].trim();

          const value =
            parts
              .slice(1)
              .join(':')
              .trim();

          result[key] =
            value;
        }
      });

    return result;
  }

  getSeverityBadgeClass(
    score: number
  ): string {

    if (score >= 8) {

      return `
        bg-red-100
        text-red-700
        border-red-300
      `;
    }

    if (score >= 6) {

      return `
        bg-orange-100
        text-orange-700
        border-orange-300
      `;
    }

    if (score >= 4) {

      return `
        bg-yellow-100
        text-yellow-700
        border-yellow-300
      `;
    }

    return `
      bg-emerald-100
      text-emerald-700
      border-emerald-300
    `;
  }

  getStatusClass(
    status: string
  ): string {

    switch (
      (status || '')
        .toLowerCase()
    ) {

      case 'resolved':

        return `
          bg-green-600
          text-white
          border
          border-green-700
          shadow-md
        `;

      case 'objection':

        return `
          bg-red-600
          text-white
          border
          border-red-700
          shadow-md
        `;

      default:

        return `
          bg-slate-600
          text-white
        `;
    }
  }









  
}