import { Component, inject, Injector, Input, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subject } from 'rxjs';
import { BaseListFacade, DataTableComponent, ObserveVisibilityDirective } from 'digital-core';
import { SHIPMENTS_CARD_CONFIG } from '../config/shipments-card.config';

export interface ShipmentCard {
  key: string;
  title: string;
}

@Component({
  selector: 'app-shipment-card',
  standalone: true,
  imports: [CommonModule, DataTableComponent, ObserveVisibilityDirective],
  template: `
    <div class="card" dcObserveVisibility (visible)="onVisible()">
      <div class="card-header">
        <h3>{{ card.title }}</h3>
        @if (facade) {
          <span class="badge">{{ facade.htmlBindings.totalCount }}</span>
        }
      </div>

      @if (!facade) {
        <div class="skeleton-rows">
          <div class="skeleton-row" *ngFor="let i of [1,2,3]"></div>
        </div>
      } @else {
        <dc-data-table
          [columns]="facade.config.columns"
          [rows]="facade.htmlBindings.rows"
          [emptyMessage]="facade.config.emptyMessage">
        </dc-data-table>
      }
    </div>
  `,
  styles: `
    .card { background: #fff; border: 1px solid #e5e7eb; border-radius: 8px; padding: 20px; margin-bottom: 16px; }
    .card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
    h3 { font-size: 16px; font-weight: 600; color: #111827; margin: 0; }
    .badge { background: #eff6ff; color: #2563eb; font-size: 12px; font-weight: 600; padding: 2px 8px; border-radius: 12px; }
    .skeleton-rows { display: flex; flex-direction: column; gap: 8px; }
    .skeleton-row { height: 36px; background: #f3f4f6; border-radius: 4px; animation: pulse 1.5s infinite; }
    @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
  `
})
export class ShipmentCardComponent implements OnDestroy {
  @Input() card!: ShipmentCard;

  private injector = inject(Injector);
  private ngUnsubscribe$ = new Subject<void>();

  facade: BaseListFacade<Record<string, unknown>> | null = null;

  onVisible() {
    const FacadeClass = SHIPMENTS_CARD_CONFIG[this.card.key];
    if (!FacadeClass) return;

    // Facade instantiated only when card enters viewport
    this.facade = new FacadeClass(this.injector);
    this.facade.ngUnsubscribe$ = this.ngUnsubscribe$;
    this.facade.loadData();
  }

  ngOnDestroy() {
    this.ngUnsubscribe$.next();
    this.ngUnsubscribe$.complete();
  }
}
