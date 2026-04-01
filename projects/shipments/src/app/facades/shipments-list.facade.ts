import { Injector } from '@angular/core';
import { BaseListFacade } from 'digital-core';
import { ShipmentsConfig } from '../config/shipments.config';

export class ShipmentsListFacade extends BaseListFacade<Record<string, unknown>> {

  constructor(injector: Injector) {
    super(injector);
  }

  get config() {
    return ShipmentsConfig;
  }
}
