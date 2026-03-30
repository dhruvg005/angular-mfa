import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'dc-data-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './data-card.component.html',
  styles: `
    .card {
      background: #fff;
      border: 1px solid #e5e7eb;
      border-radius: 8px;
      padding: 16px;
    }
    .card-title { font-size: 12px; color: #6b7280; margin-bottom: 4px; }
    .card-value { font-size: 24px; font-weight: 700; color: #111827; }
    .card-subtitle { font-size: 12px; color: #9ca3af; margin-top: 4px; }
  `
})
export class DataCardComponent {
  @Input() title = '';
  @Input() value: string | number = '';
  @Input() subtitle = '';
}
