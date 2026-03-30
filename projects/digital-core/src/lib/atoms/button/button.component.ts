import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'dc-button',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './button.component.html',
  styles: `
    button {
      border-radius: 4px;
      font-weight: 500;
      cursor: pointer;
      border: none;
      transition: opacity 0.2s;
    }
    button:disabled { opacity: 0.5; cursor: not-allowed; }
    button.primary { background: #2563eb; color: #fff; }
    button.secondary { background: #e5e7eb; color: #111; }
    button.danger { background: #dc2626; color: #fff; }
    button.ghost { background: transparent; color: #2563eb; border: 1px solid #2563eb; }
    button.sm { padding: 4px 12px; font-size: 12px; }
    button.md { padding: 8px 16px; font-size: 14px; }
    button.lg { padding: 12px 24px; font-size: 16px; }
  `
})
export class ButtonComponent {
  @Input() variant: ButtonVariant = 'primary';
  @Input() size: ButtonSize = 'md';
  @Input() disabled = false;
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
  @Output() clicked = new EventEmitter<void>();
}
