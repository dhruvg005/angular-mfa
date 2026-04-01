import { IListPageConfig } from 'digital-core';

export const ShipmentsDeliveredConfig: IListPageConfig = {
  apiEndpoint: '/api/shipments',
  searchKeys: ['trackingNumber', 'destination'],
  columns: [
    { key: 'id', label: '#', width: '60px' },
    { key: 'trackingNumber', label: 'Tracking No.' },
    { key: 'destination', label: 'Destination' },
    { key: 'status', label: 'Status' },
    { key: 'carrier', label: 'Carrier' },
  ],
  detailRoute: '/shipments',
  pageTitle: 'Delivered',
  pageSubtitle: 'Successfully delivered shipments',
  emptyMessage: 'No delivered shipments',
  searchPlaceholder: 'Search by tracking number or destination...',
  filterKey: 'status',
  filterValue: 'Delivered',
};
