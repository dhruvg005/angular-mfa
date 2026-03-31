import { Routes } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';

export const SHIPMENTS_MF_ROUTES: Routes = [
  {
    path: '',
    providers: [provideHttpClient()],
    children: [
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
    ],
  },
];
