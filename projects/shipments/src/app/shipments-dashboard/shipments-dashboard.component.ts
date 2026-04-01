import { Component, inject, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ShipmentCardComponent, ShipmentCard } from '../shipment-card/shipment-card.component';

@Component({
  selector: 'app-shipments-dashboard',
  standalone: true,
  imports: [ShipmentCardComponent],
  template: `
    <div class="dashboard-header">
      <h2>Shipment Dashboards</h2>
    </div>
    @for (card of cards; track card.key) {
      <app-shipment-card [card]="card"></app-shipment-card>
    }
  `,
  styles: `
    .dashboard-header { margin: 32px 0 16px; }
    h2 { font-size: 18px; font-weight: 700; color: #111827; }
  `
})
export class ShipmentsDashboardComponent implements OnInit {
  private http = inject(HttpClient);
  cards: ShipmentCard[] = [];

  ngOnInit() {
    // API drives which cards exist — no hardcoding in component
    this.http.get<ShipmentCard[]>('/api/shipment-cards')
      .subscribe(data => this.cards = data);
  }
}
