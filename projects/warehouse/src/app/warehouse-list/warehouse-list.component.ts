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

interface WarehouseItem {
  id: string;
  sku: string;
  name: string;
  quantity: number;
  location: string;
  status: string;
}

@Component({
  selector: 'app-warehouse-list',
  standalone: true,
  imports: [RouterLink, PageHeaderComponent, DataTableComponent, SearchBarComponent, BadgeComponent, ButtonComponent],
  templateUrl: './warehouse-list.component.html',
  styles: `
    .stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-bottom: 24px; }
    .toolbar { margin-bottom: 16px; }
    .stat { background: #fff; border: 1px solid #e5e7eb; border-radius: 8px; padding: 16px; text-align: center; }
    .stat-value { font-size: 28px; font-weight: 700; color: #059669; }
    .stat-label { font-size: 12px; color: #6b7280; margin-top: 4px; }
  `
})
export class WarehouseListComponent {
  columns: TableColumn[] = [
    { key: 'id', label: '#', width: '60px' },
    { key: 'sku', label: 'SKU' },
    { key: 'name', label: 'Item Name' },
    { key: 'quantity', label: 'Quantity' },
    { key: 'location', label: 'Location' },
    { key: 'status', label: 'Status' },
  ];

  allItems: WarehouseItem[] = [
    { id: '1', sku: 'WH-A100', name: 'Industrial Sensor', quantity: 240, location: 'Aisle A-1', status: 'In Stock' },
    { id: '2', sku: 'WH-B202', name: 'Hydraulic Pump', quantity: 18, location: 'Aisle B-5', status: 'Low Stock' },
    { id: '3', sku: 'WH-C303', name: 'Control Panel', quantity: 0, location: 'Aisle C-2', status: 'Out of Stock' },
    { id: '4', sku: 'WH-D404', name: 'Safety Valve', quantity: 90, location: 'Aisle D-3', status: 'In Stock' },
    { id: '5', sku: 'WH-E505', name: 'Flow Meter', quantity: 55, location: 'Aisle E-1', status: 'In Stock' },
  ];

  rows: Record<string, unknown>[] = this.allItems as unknown as Record<string, unknown>[];

  onSearch(query: string) {
    this.rows = this.allItems.filter(
      (item) =>
        item.sku.toLowerCase().includes(query.toLowerCase()) ||
        item.name.toLowerCase().includes(query.toLowerCase())
    ) as unknown as Record<string, unknown>[];
  }
}
