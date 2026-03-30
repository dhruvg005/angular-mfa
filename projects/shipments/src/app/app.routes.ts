import { Routes } from '@angular/router';
import { ShipmentsListComponent } from './shipments-list/shipments-list.component';
import { ShipmentDetailComponent } from './shipment-detail/shipment-detail.component';

export const routes: Routes = [
  {
    path: '',
    component: ShipmentsListComponent,
  },
  {
    path: ':id',
    component: ShipmentDetailComponent,
  },
];
