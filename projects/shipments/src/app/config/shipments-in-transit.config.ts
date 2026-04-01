import { IListPageConfig } from 'digital-core';

export const ShipmentsInTransitConfig: IListPageConfig = {
  apiEndpoint: '/api/shipments',
  searchKeys: ['trackingNumber', 'destination'],
  columns: [
    { key: 'id', label: '#', width: '60px' },
    { key: 'trackingNumber', label: 'Tracking No.' },
    { key: 'destination', label: 'Destination' },
    { key: 'estimatedDelivery', label: 'ETA' },
    { key: 'carrier', label: 'Carrier' },
  ],
  detailRoute: '/shipments',
  pageTitle: 'In Transit',
  pageSubtitle: 'Shipments currently in transit',
  emptyMessage: 'No shipments in transit',
  searchPlaceholder: 'Search by tracking number or destination...',
  filterKey: 'status',
  filterValue: 'In Transit',
};
