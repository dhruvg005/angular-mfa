import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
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
  category: string;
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
export class WarehouseListComponent implements OnInit {
  private http = inject(HttpClient);
  private router = inject(Router);

  columns: TableColumn[] = [
    { key: 'id', label: '#', width: '60px' },
    { key: 'sku', label: 'SKU' },
    { key: 'name', label: 'Item Name' },
    { key: 'quantity', label: 'Quantity' },
    { key: 'location', label: 'Location' },
    { key: 'status', label: 'Status' },
  ];

  allItems: WarehouseItem[] = [];
  rows: Record<string, unknown>[] = [];

  ngOnInit() {
    this.http.get<WarehouseItem[]>('/api/warehouse').subscribe(data => {
      this.allItems = data;
      this.rows = data as unknown as Record<string, unknown>[];
    });
  }

  onRowClick(row: Record<string, unknown>) {
    this.router.navigate(['/warehouse', row['id']]);
  }

  onSearch(query: string) {
    this.rows = this.allItems.filter(
      item =>
        item.sku.toLowerCase().includes(query.toLowerCase()) ||
        item.name.toLowerCase().includes(query.toLowerCase())
    ) as unknown as Record<string, unknown>[];
  }
}
