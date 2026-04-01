import { Injector } from '@angular/core';
import { BaseListFacade } from 'digital-core';
import { ShipmentsInTransitConfig } from '../config/shipments-in-transit.config';

export class ShipmentsInTransitFacade extends BaseListFacade<Record<string, unknown>> {

  constructor(injector: Injector) { super(injector); }
  get config() { return ShipmentsInTransitConfig; }
}
