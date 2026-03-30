import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export type BadgeStatus = 'success' | 'warning' | 'danger' | 'info' | 'neutral';

@Component({
  selector: 'dc-badge',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './badge.component.html',
  styles: `
    span {
      display: inline-block;
      padding: 2px 8px;
      border-radius: 12px;
      font-size: 11px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.4px;
    }
    span.success { background: #dcfce7; color: #16a34a; }
    span.warning { background: #fef9c3; color: #ca8a04; }
    span.danger  { background: #fee2e2; color: #dc2626; }
    span.info    { background: #dbeafe; color: #2563eb; }
    span.neutral { background: #f3f4f6; color: #6b7280; }
  `
})
export class BadgeComponent {
  @Input() status: BadgeStatus = 'neutral';
  @Input() label = '';
}
