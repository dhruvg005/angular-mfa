import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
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
export class ShipmentsListComponent {
  columns: TableColumn[] = [
    { key: 'id', label: '#', width: '60px' },
    { key: 'trackingNumber', label: 'Tracking No.' },
    { key: 'destination', label: 'Destination' },
    { key: 'status', label: 'Status' },
    { key: 'estimatedDelivery', label: 'ETA' },
  ];

  allShipments: Shipment[] = [
    { id: '1', trackingNumber: 'SHP-001', destination: 'New York, NY', status: 'In Transit', estimatedDelivery: '2026-04-01' },
    { id: '2', trackingNumber: 'SHP-002', destination: 'Los Angeles, CA', status: 'Delivered', estimatedDelivery: '2026-03-28' },
    { id: '3', trackingNumber: 'SHP-003', destination: 'Chicago, IL', status: 'Pending', estimatedDelivery: '2026-04-03' },
    { id: '4', trackingNumber: 'SHP-004', destination: 'Houston, TX', status: 'In Transit', estimatedDelivery: '2026-04-02' },
    { id: '5', trackingNumber: 'SHP-005', destination: 'Phoenix, AZ', status: 'Delivered', estimatedDelivery: '2026-03-29' },
  ];

  rows: Record<string, unknown>[] = this.allShipments as unknown as Record<string, unknown>[];

  onSearch(query: string) {
    this.rows = this.allShipments.filter(
      (s) =>
        s.trackingNumber.toLowerCase().includes(query.toLowerCase()) ||
        s.destination.toLowerCase().includes(query.toLowerCase())
    ) as unknown as Record<string, unknown>[];
  }
}
