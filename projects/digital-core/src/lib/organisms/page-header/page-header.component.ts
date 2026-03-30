import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'dc-page-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './page-header.component.html',
  styles: `
    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 16px 0;
      border-bottom: 1px solid #e5e7eb;
      margin-bottom: 24px;
    }
    h1 { font-size: 24px; font-weight: 700; color: #111827; margin: 0; }
    p { font-size: 14px; color: #6b7280; margin: 4px 0 0; }
    .actions { display: flex; gap: 8px; }
  `
})
export class PageHeaderComponent {
  @Input() title = '';
  @Input() subtitle = '';
}
