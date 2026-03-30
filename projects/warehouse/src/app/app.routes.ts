import { Routes } from '@angular/router';
import { WarehouseListComponent } from './warehouse-list/warehouse-list.component';
import { WarehouseDetailComponent } from './warehouse-detail/warehouse-detail.component';

export const routes: Routes = [
  {
    path: '',
    component: WarehouseListComponent,
  },
  {
    path: ':id',
    component: WarehouseDetailComponent,
  },
];
