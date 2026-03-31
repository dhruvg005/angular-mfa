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
    ]),
  ],
})
export class WarehouseMFWrapperModule {}
