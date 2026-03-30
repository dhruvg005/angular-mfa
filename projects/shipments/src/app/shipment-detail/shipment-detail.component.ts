import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RouterLink } from '@angular/router';
import { PageHeaderComponent, BadgeComponent, ButtonComponent } from 'digital-core';

@Component({
  selector: 'app-shipment-detail',
  standalone: true,
  imports: [RouterLink, PageHeaderComponent, BadgeComponent, ButtonComponent],
  templateUrl: './shipment-detail.component.html',
  styles: `
    .detail-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
    .detail-field { margin-bottom: 16px; }
    .detail-label { font-size: 12px; color: #6b7280; margin-bottom: 4px; }
    .detail-value { font-size: 15px; font-weight: 500; color: #111827; }
    .card { background: #fff; border: 1px solid #e5e7eb; border-radius: 8px; padding: 20px; }
  `
})
export class ShipmentDetailComponent {
  shipmentId: string;

  constructor(private route: ActivatedRoute) {
    this.shipmentId = this.route.snapshot.paramMap.get('id') ?? '';
  }
}
