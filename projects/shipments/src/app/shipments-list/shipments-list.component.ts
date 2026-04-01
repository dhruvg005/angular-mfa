import { Component, inject, Injector, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject } from 'rxjs';
import {
  PageHeaderComponent,
  DataTableComponent,
  SearchBarComponent,
  ButtonComponent,
  BaseListFacade,
} from 'digital-core';
import { ShipmentsListFacade } from '../facades/shipments-list.facade';
import { ShipmentsDashboardComponent } from '../shipments-dashboard/shipments-dashboard.component';

@Component({
  selector: 'app-shipments-list',
  standalone: true,
  imports: [PageHeaderComponent, DataTableComponent, SearchBarComponent, ButtonComponent, ShipmentsDashboardComponent],
  templateUrl: './shipments-list.component.html',
  styles: `
    .stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-bottom: 24px; }
    .toolbar { margin-bottom: 16px; }
    .stat { background: #fff; border: 1px solid #e5e7eb; border-radius: 8px; padding: 16px; text-align: center; }
    .stat-value { font-size: 28px; font-weight: 700; color: #2563eb; }
    .stat-label { font-size: 12px; color: #6b7280; margin-top: 4px; }
  `
})
export class ShipmentsListComponent implements OnInit, OnDestroy {
  private ngUnsubscribe$ = new Subject<void>();
  private router = inject(Router);
  private injector = inject(Injector);
  private route = inject(ActivatedRoute);

  // Picks facade from route data — falls back to default ShipmentsListFacade
  readonly facade: BaseListFacade<Record<string, unknown>> = this.createFacade();

  private createFacade(): BaseListFacade<Record<string, unknown>> {
    const FacadeClass = this.route.snapshot.data['facade'];
    return FacadeClass
      ? new FacadeClass(this.injector)
      : new ShipmentsListFacade(this.injector);
  }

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
