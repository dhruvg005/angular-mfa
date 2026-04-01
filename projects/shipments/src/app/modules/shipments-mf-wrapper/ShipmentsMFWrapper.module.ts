import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { ShipmentsInTransitFacade } from '../../facades/shipments-in-transit.facade';
import { ShipmentsDeliveredFacade } from '../../facades/shipments-delivered.facade';

@NgModule({
  imports: [
    CommonModule,
    HttpClientModule,
    RouterModule.forChild([
      {
        path: '',
        loadComponent: () =>
          import('../../shipments-list/shipments-list.component').then(
            (m) => m.ShipmentsListComponent
          ),
      },
      {
        path: 'in-transit',
        data: { facade: ShipmentsInTransitFacade },
        loadComponent: () =>
          import('../../shipments-list/shipments-list.component').then(
            (m) => m.ShipmentsListComponent
          ),
      },
      {
        path: 'delivered',
        data: { facade: ShipmentsDeliveredFacade },
        loadComponent: () =>
          import('../../shipments-list/shipments-list.component').then(
            (m) => m.ShipmentsListComponent
          ),
      },
      {
        path: ':id',
        loadComponent: () =>
          import('../../shipment-detail/shipment-detail.component').then(
            (m) => m.ShipmentDetailComponent
          ),
      },
    ]),
  ],
})
export class ShipmentsMFWrapperModule {}
