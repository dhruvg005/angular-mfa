import { Injector } from '@angular/core';
import { BaseListFacade } from 'digital-core';
import { WarehouseConfig } from '../config/warehouse.config';

export class WarehouseListFacade extends BaseListFacade<Record<string, unknown>> {

  constructor(injector: Injector) {
    super(injector);
  }

  get config() {
    return WarehouseConfig;
  }
}
