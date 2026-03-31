import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'dc-l3-banner',
  imports: [CommonModule],
  template: `
    <div class="l3-banner">
      <h2>Coming from L3</h2>
    </div>
  `,
})
export class L3BannerComponent {}
