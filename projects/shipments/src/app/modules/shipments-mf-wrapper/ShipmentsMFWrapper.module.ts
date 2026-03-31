import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';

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
