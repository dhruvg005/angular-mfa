import { Routes } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';

export const WAREHOUSE_MF_ROUTES: Routes = [
  {
    path: '',
    providers: [provideHttpClient()],
    children: [
      {
        path: '',
        loadComponent: () =>
          import('../../warehouse-list/warehouse-list.component').then(
            (m) => m.WarehouseListComponent
          ),
      },
      {
        path: ':id',
        loadComponent: () =>
          import('../../warehouse-detail/warehouse-detail.component').then(
            (m) => m.WarehouseDetailComponent
          ),
      },
    ],
  },
];
