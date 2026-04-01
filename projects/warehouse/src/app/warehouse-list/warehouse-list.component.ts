import { Component, inject, Injector, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Subject } from 'rxjs';
import {
  PageHeaderComponent,
  DataTableComponent,
  SearchBarComponent,
  ButtonComponent,
} from 'digital-core';
import { WarehouseListFacade } from '../facades/warehouse-list.facade';

@Component({
  selector: 'app-warehouse-list',
  standalone: true,
  imports: [PageHeaderComponent, DataTableComponent, SearchBarComponent, ButtonComponent],
  templateUrl: './warehouse-list.component.html',
  styles: `
    .stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-bottom: 24px; }
    .toolbar { margin-bottom: 16px; }
    .stat { background: #fff; border: 1px solid #e5e7eb; border-radius: 8px; padding: 16px; text-align: center; }
    .stat-value { font-size: 28px; font-weight: 700; color: #059669; }
    .stat-label { font-size: 12px; color: #6b7280; margin-top: 4px; }
  `
})
export class WarehouseListComponent implements OnInit, OnDestroy {
  private ngUnsubscribe$ = new Subject<void>();
  private router = inject(Router);

  // Component just creates facade — zero business logic here
  readonly facade = new WarehouseListFacade(inject(Injector));

  ngOnInit() {
    this.facade.ngUnsubscribe$ = this.ngUnsubscribe$;
    this.facade.loadData();
  }

  onRowClick(row: Record<string, unknown>) {
    this.router.navigate([this.facade.config.detailRoute, row['id']]);
  }

  ngOnDestroy() {
    this.ngUnsubscribe$.next();
    this.ngUnsubscribe$.complete();
  }
}
