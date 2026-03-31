import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { PageHeaderComponent, BadgeComponent, ButtonComponent } from 'digital-core';
import { L3BannerComponent } from 'digital-core/l3';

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
  selector: 'app-warehouse-detail',
  standalone: true,
  imports: [RouterLink, PageHeaderComponent, BadgeComponent, ButtonComponent, L3BannerComponent],
  templateUrl: './warehouse-detail.component.html',
  styles: `
    .detail-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
    .detail-field { margin-bottom: 16px; }
    .detail-label { font-size: 12px; color: #6b7280; margin-bottom: 4px; }
    .detail-value { font-size: 15px; font-weight: 500; color: #111827; }
    .card { background: #fff; border: 1px solid #e5e7eb; border-radius: 8px; padding: 20px; }
  `
})
export class WarehouseDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private http = inject(HttpClient);

  itemId = this.route.snapshot.paramMap.get('id') ?? '';
  item: WarehouseItem | null = null;

  ngOnInit() {
    this.http.get<WarehouseItem>(`/api/warehouse/${this.itemId}`).subscribe(data => {
      this.item = data;
    });
  }
}
