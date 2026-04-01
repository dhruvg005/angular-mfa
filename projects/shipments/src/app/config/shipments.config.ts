import { IListPageConfig } from 'digital-core';

export const ShipmentsConfig: IListPageConfig = {
  apiEndpoint: '/api/shipments',
  searchKeys: ['trackingNumber', 'destination'],
  columns: [
    { key: 'id', label: '#', width: '60px' },
    { key: 'trackingNumber', label: 'Tracking No.' },
    { key: 'destination', label: 'Destination' },
    { key: 'status', label: 'Status' },
    { key: 'estimatedDelivery', label: 'ETA' },
  ],
  detailRoute: '/shipments',
  pageTitle: 'Shipments',
  pageSubtitle: 'Track and manage all shipments',
  emptyMessage: 'No shipments found',
  searchPlaceholder: 'Search by tracking number or destination...',
};
