import { Injector } from '@angular/core';
import { BaseListFacade } from 'digital-core';
import { ShipmentsDeliveredConfig } from '../config/shipments-delivered.config';

export class ShipmentsDeliveredFacade extends BaseListFacade<Record<string, unknown>> {
  constructor(injector: Injector) { super(injector); }
  get config() { return ShipmentsDeliveredConfig; }
}
