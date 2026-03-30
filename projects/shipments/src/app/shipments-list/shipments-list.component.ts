import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import {
  PageHeaderComponent,
  DataTableComponent,
  SearchBarComponent,
  BadgeComponent,
  ButtonComponent,
  TableColumn,
} from 'digital-core';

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
  selector: 'app-shipments-list',
  standalone: true,
  imports: [RouterLink, PageHeaderComponent, DataTableComponent, SearchBarComponent, BadgeComponent, ButtonComponent],
  templateUrl: './shipments-list.component.html',
  styles: `
    .stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-bottom: 24px; }
    .toolbar { margin-bottom: 16px; }
    .stat { background: #fff; border: 1px solid #e5e7eb; border-radius: 8px; padding: 16px; text-align: center; }
    .stat-value { font-size: 28px; font-weight: 700; color: #2563eb; }
    .stat-label { font-size: 12px; color: #6b7280; margin-top: 4px; }
  `
})
export class ShipmentsListComponent implements OnInit {
  private http = inject(HttpClient);

  columns: TableColumn[] = [
    { key: 'id', label: '#', width: '60px' },
    { key: 'trackingNumber', label: 'Tracking No.' },
    { key: 'destination', label: 'Destination' },
    { key: 'status', label: 'Status' },
    { key: 'estimatedDelivery', label: 'ETA' },
  ];

  allShipments: Shipment[] = [];
  rows: Record<string, unknown>[] = [];

  ngOnInit() {
    this.http.get<Shipment[]>('/api/shipments').subscribe(data => {
      this.allShipments = data;
      this.rows = data as unknown as Record<string, unknown>[];
    });
  }

  onSearch(query: string) {
    this.rows = this.allShipments.filter(
      s =>
        s.trackingNumber.toLowerCase().includes(query.toLowerCase()) ||
        s.destination.toLowerCase().includes(query.toLowerCase())
    ) as unknown as Record<string, unknown>[];
  }
}
