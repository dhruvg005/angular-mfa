import { Injector } from '@angular/core';
import { BaseListFacade } from 'digital-core';
import { ShipmentsListFacade } from '../facades/shipments-list.facade';
import { ShipmentsInTransitFacade } from '../facades/shipments-in-transit.facade';
import { ShipmentsDeliveredFacade } from '../facades/shipments-delivered.facade';

export type FacadeConstructor = new (injector: Injector) => BaseListFacade<Record<string, unknown>>;

// Central registry — add a new card type here, everything else is automatic
export const SHIPMENTS_CARD_CONFIG: Record<string, FacadeConstructor> = {
  'all':        ShipmentsListFacade,
  'in-transit': ShipmentsInTransitFacade,
  'delivered':  ShipmentsDeliveredFacade,
};
