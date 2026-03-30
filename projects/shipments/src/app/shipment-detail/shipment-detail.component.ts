import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { PageHeaderComponent, BadgeComponent, ButtonComponent } from 'digital-core';

interface Shipment {
  id: string;
  trackingNumber: string;
  destination: string;
  status: string;
  estimatedDelivery: string;
  carrier: string;
  weight: string;
}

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
export class ShipmentDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private http = inject(HttpClient);

  shipmentId = this.route.snapshot.paramMap.get('id') ?? '';
  shipment: Shipment | null = null;

  ngOnInit() {
    this.http.get<Shipment>(`/api/shipments/${this.shipmentId}`).subscribe(data => {
      this.shipment = data;
    });
  }
}
